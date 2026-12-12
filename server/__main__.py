"""Run with python -m server from the Keystep project folder."""

import argparse
import json
import os
import sqlite3
import threading
import time
from collections import deque
from http import cookies
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit

from . import accounts

ROOT = Path(__file__).resolve().parent.parent
MAX_REQUEST = 4 * 1024 * 1024


class KeystepServer(ThreadingHTTPServer):
    def __init__(self, address, path, secure_cookies):
        self.database_path = path
        self.secure_cookies = secure_cookies
        self.auth_attempts = deque()
        self.auth_lock = threading.Lock()
        self.auth_workers = threading.BoundedSemaphore(4)
        super().__init__(address, KeystepHandler)

    def limit_auth(self, address):
        now = time.monotonic()
        with self.auth_lock:
            while self.auth_attempts and now - self.auth_attempts[0][0] >= 60:
                self.auth_attempts.popleft()
            if len(self.auth_attempts) >= 120 or sum(ip == address for _, ip in self.auth_attempts) >= 15:
                raise accounts.RequestError("Too many attempts. Try again in a minute.", 429)
            self.auth_attempts.append((now, address))


class KeystepHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def send_head(self):
        path = unquote(urlsplit(self.path).path)
        parts = path.split("/")
        if path not in ("/", "/index.html") and (
            len(parts) < 3 or parts[1] not in ("src", "workbooks")
            or any(part.startswith(".") for part in parts[2:])
            or not self.static_file_allowed(path)
        ):
            self.send_error(404)
            return None
        return super().send_head()

    def static_file_allowed(self, path):
        translated = Path(self.translate_path(path)).resolve()
        folder = ROOT / path.split("/")[1]
        return translated.is_relative_to(folder) and translated.is_file()

    def do_GET(self):
        if urlsplit(self.path).path.startswith("/api/"):
            self.api("GET")
        else:
            super().do_GET()

    def do_POST(self):
        self.api("POST")

    def do_PUT(self):
        self.api("PUT")

    def json_response(self, status, data, session=None):
        body = json.dumps(data).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        if session is not None:
            age = accounts.SESSION_TTL if session else 0
            flag = "; Secure" if self.server.secure_cookies else ""
            self.send_header("Set-Cookie", f"keystep_session={session}; Path=/; HttpOnly; SameSite=Strict; Max-Age={age}{flag}")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def token(self):
        try:
            jar = cookies.SimpleCookie(self.headers.get("Cookie", ""))
            return jar["keystep_session"].value if "keystep_session" in jar else None
        except cookies.CookieError:
            return None

    def request_data(self):
        if self.headers.get("Sec-Fetch-Site") == "cross-site":
            raise accounts.RequestError("Use Keystep from its own origin.", 403)
        if self.headers.get_content_type() != "application/json":
            raise accounts.RequestError("Use a JSON request.", 415)
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if not 0 < length <= MAX_REQUEST:
                raise accounts.RequestError("The progress update is too large or empty.", 413)
            data = json.loads(self.rfile.read(length))
            if not isinstance(data, dict):
                raise ValueError
            return data
        except (ValueError, RecursionError) as error:
            raise accounts.RequestError("Invalid JSON request.") from error

    def api(self, method):
        path = urlsplit(self.path).path
        auth_methods = {
            "/api/register": accounts.register,
            "/api/login": accounts.login,
            "/api/recover": accounts.reset_password,
        }
        try:
            data = self.request_data() if method != "GET" else {}
            token = self.token()
            session = None
            with accounts.database(self.server.database_path) as db:
                user = accounts.account_for(db, token)
                if method == "GET" and path == "/api/account":
                    result = accounts.read_state(db, user) if user else None
                elif method == "POST" and path in auth_methods:
                    self.server.limit_auth(self.client_address[0])
                    if not self.server.auth_workers.acquire(blocking=False):
                        raise accounts.RequestError("Sign-in is busy. Try again shortly.", 429)
                    try:
                        authenticated = auth_methods[path](db, data)
                    finally:
                        self.server.auth_workers.release()
                    if isinstance(authenticated, tuple):
                        session, code = authenticated
                    else:
                        session, code = authenticated, None
                    if token:
                        db.execute("DELETE FROM sessions WHERE token_hash = ?", (accounts.digest(token),))
                    result = accounts.read_state(db, accounts.account_for(db, session))
                    if code:
                        result["recoveryCode"] = code
                elif method == "POST" and path == "/api/logout":
                    if token:
                        db.execute("DELETE FROM sessions WHERE token_hash = ?", (accounts.digest(token),))
                    result, session = None, ""
                elif not user:
                    raise accounts.RequestError("Sign in to continue.", 401)
                elif method == "PUT" and path == "/api/profile":
                    profile = accounts.clean_profile(data)
                    db.execute("UPDATE users SET profile = ? WHERE id = ?", (json.dumps(profile), user["id"]))
                    result = profile
                elif method == "PUT" and path.startswith("/api/progress/"):
                    section = path.removeprefix("/api/progress/")
                    revision = accounts.write_progress(db, user["id"], section, data.get("revision"), data.get("data"))
                    result = {"revision": revision}
                else:
                    raise accounts.RequestError("Page not found.", 404)
            self.json_response(200, result, session)
        except accounts.RequestError as error:
            self.json_response(error.status, {"error": str(error)})
        except sqlite3.OperationalError:
            self.json_response(503, {"error": "The account database is temporarily unavailable. Try again."})


def main():
    parser = argparse.ArgumentParser(description="Run Keystep locally")
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=3000)
    parser.add_argument("--database", type=Path, default=Path(os.environ.get("KEYSTEP_DB", ROOT / ".keystep" / "keystep.sqlite3")))
    parser.add_argument("--secure-cookies", action="store_true", help="Use behind an HTTPS reverse proxy")
    args = parser.parse_args()
    args.database.parent.mkdir(parents=True, exist_ok=True)
    accounts.initialize(args.database)
    with KeystepServer((args.host, args.port), args.database, args.secure_cookies) as server:
        print(f"Keystep listening on {args.host}:{server.server_port}", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
