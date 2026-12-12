"""SQLite storage and credential helpers for Keystep's single-server deployment."""

import datetime
import hashlib
import hmac
import json
import re
import secrets
import sqlite3
import time
from contextlib import contextmanager

USERNAME = re.compile(r"[a-zA-Z0-9_]{3,24}\Z")
SESSION_TTL = 7 * 24 * 60 * 60
SECTIONS = {"typing", "excel", "python"}

SCHEMA = """
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY,
    username TEXT NOT NULL COLLATE NOCASE UNIQUE,
    password TEXT NOT NULL,
    recovery_hash TEXT NOT NULL UNIQUE,
    profile TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS progress (
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    section TEXT NOT NULL,
    revision INTEGER NOT NULL,
    payload TEXT NOT NULL,
    PRIMARY KEY (user_id, section)
);
"""


class RequestError(Exception):
    def __init__(self, message, status=400):
        super().__init__(message)
        self.status = status


@contextmanager
def database(path):
    db = sqlite3.connect(path)
    db.row_factory = sqlite3.Row
    db.execute("PRAGMA foreign_keys = ON")
    try:
        with db:
            yield db
    finally:
        db.close()


def initialize(path):
    with database(path) as db:
        db.execute("PRAGMA journal_mode = WAL")
        db.executescript(SCHEMA)


def digest(token):
    return hashlib.sha256(token.encode()).hexdigest()


def password_hash(password, salt=None):
    salt = salt or secrets.token_hex(16)
    hashed = hashlib.scrypt(
        password.encode(), salt=bytes.fromhex(salt), n=32768, r=8, p=1, maxmem=64 * 1024 * 1024
    )
    return f"{salt}:{hashed.hex()}"


def valid_password(value):
    if not isinstance(value, str) or not 12 <= len(value) <= 128:
        raise RequestError("Use a password of 12 to 128 characters.")
    return value


def clean_profile(data):
    profile = {}
    for key, limit in {"name": 80, "dob": 10, "gender": 40, "location": 100, "role": 30}.items():
        value = data.get(key, "")
        if not isinstance(value, str) or len(value.strip()) > limit:
            raise RequestError(f"Check the {key} field.")
        profile[key] = value.strip()
    if not profile["name"]:
        raise RequestError("Enter a display name.")
    if profile["dob"]:
        try:
            birth = datetime.date.fromisoformat(profile["dob"])
            if birth.isoformat() != profile["dob"] or not datetime.date(1900, 1, 1) <= birth <= datetime.date.today():
                raise ValueError
        except ValueError as error:
            raise RequestError("Enter a valid date of birth.") from error
    if profile["role"] not in ("", "Student", "Working professional", "Job seeker", "Other"):
        raise RequestError("Choose a learner role.")
    goal = data.get("goal", 40)
    if type(goal) is not int or not 10 <= goal <= 250:
        raise RequestError("Choose a typing target from 10 to 250 WPM.")
    profile["goal"] = goal
    path = data.get("practicePath", "")
    if path not in ("", "everyday", "office", "jobs"):
        raise RequestError("Choose a valid practice path.")
    profile["practicePath"] = path
    return profile


def create_session(db, user_id):
    token = secrets.token_urlsafe(32)
    now = int(time.time())
    db.execute("DELETE FROM sessions WHERE expires <= ?", (now,))
    db.execute("INSERT INTO sessions VALUES (?, ?, ?)", (digest(token), user_id, now + SESSION_TTL))
    return token


def register(db, data):
    username = data.get("username")
    if not isinstance(username, str) or not USERNAME.fullmatch(username):
        raise RequestError("Use 3 to 24 letters, numbers, or underscores for your username.")
    profile = clean_profile(data)
    password = password_hash(valid_password(data.get("password")))
    code = secrets.token_urlsafe(24)
    try:
        result = db.execute(
            "INSERT INTO users (username, password, recovery_hash, profile) VALUES (?, ?, ?, ?)",
            (username, password, digest(code), json.dumps(profile)),
        )
    except sqlite3.IntegrityError as error:
        raise RequestError("That username is unavailable.", 409) from error
    return create_session(db, result.lastrowid), code


def login(db, data):
    username, password = data.get("username"), data.get("password")
    if not isinstance(username, str) or not isinstance(password, str) or len(password) > 128:
        raise RequestError("Username or password is incorrect.", 401)
    user = db.execute("SELECT id, password FROM users WHERE username = ?", (username,)).fetchone()
    stored = user["password"] if user else ("0" * 32 + ":" + "0" * 128)
    verified = hmac.compare_digest(password_hash(password, stored.split(":")[0]), stored)
    if not user or not verified:
        raise RequestError("Username or password is incorrect.", 401)
    return create_session(db, user["id"])


def reset_password(db, data):
    code = data.get("code")
    if not isinstance(code, str) or not 1 <= len(code) <= 64:
        raise RequestError("That recovery code is invalid.")
    password = password_hash(valid_password(data.get("password")))
    replacement = secrets.token_urlsafe(24)
    updated = db.execute(
        "UPDATE users SET password = ?, recovery_hash = ? WHERE recovery_hash = ? RETURNING id",
        (password, digest(replacement), digest(code.strip())),
    ).fetchone()
    if not updated:
        raise RequestError("That recovery code is invalid.")
    db.execute("DELETE FROM sessions WHERE user_id = ?", (updated["id"],))
    return create_session(db, updated["id"]), replacement


def account_for(db, token):
    if not token:
        return None
    return db.execute(
        """SELECT users.id, users.username, users.profile FROM users
           JOIN sessions ON users.id = sessions.user_id
           WHERE token_hash = ? AND expires > ?""",
        (digest(token), int(time.time())),
    ).fetchone()


def read_state(db, user):
    rows = db.execute("SELECT section, revision, payload FROM progress WHERE user_id = ?", (user["id"],))
    return {
        "username": user["username"],
        "profile": json.loads(user["profile"]),
        "progress": {row["section"]: {"revision": row["revision"], "data": json.loads(row["payload"])} for row in rows},
    }


def write_progress(db, user_id, section, revision, payload):
    if section not in SECTIONS or type(revision) is not int or revision < 0:
        raise RequestError("Invalid progress update.")
    if section == "typing":
        if not isinstance(payload, dict) or not isinstance(payload.get("sessions"), list) or not isinstance(payload.get("keys"), dict):
            raise RequestError("Invalid typing progress.")
    elif not isinstance(payload, list) or any(not isinstance(item, str) or len(item) > 100 for item in payload):
        raise RequestError("Invalid course progress.")
    body = json.dumps(payload)
    if revision == 0:
        result = db.execute(
            "INSERT INTO progress VALUES (?, ?, 1, ?) ON CONFLICT DO NOTHING",
            (user_id, section, body),
        )
    else:
        result = db.execute(
            """UPDATE progress SET revision = revision + 1, payload = ?
               WHERE user_id = ? AND section = ? AND revision = ?""",
            (body, user_id, section, revision),
        )
    if result.rowcount != 1:
        raise RequestError("Progress changed on another device. Reload to see the latest history.", 409)
    return revision + 1
