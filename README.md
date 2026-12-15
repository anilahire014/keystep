# Keystep

Keystep is an English QWERTY typing tutor for physical keyboards. It supports guest practice in the browser and password-based accounts that sync progress through a Keystep server.

## Run locally

Clone the repository or download and extract its ZIP. Open a terminal in the project folder, the one containing `index.html`.

Use Python 3.10 or later and a modern browser. Launch the app and account server with the command for your platform.

| Platform | Command |
| --- | --- |
| macOS or Linux | `python3 -m server` |
| Windows | `py -3 -m server` |

Open http://localhost:3000 in your browser. Keep the terminal open while practicing. Press Ctrl+C in the terminal to stop the server.

Keystep has zero third-party runtime dependencies. Setup requires no `pip install`, `requirements.txt`, `npm install`, or environment variables. The Excel workbooks are included in `workbooks/`. Open them in Excel or a compatible spreadsheet app.

### Run the tests

With Node.js 20 or later, run `npm test` from the project folder. Node.js is only needed for the tests or the optional npm start script.

## Accounts and progress

Sign up with a username, password, and display name. Optional profile fields include date of birth, gender, city or country, and learner role. Save the recovery code displayed after sign-up. It can reset your password and is replaced after use. This version uses recovery codes and does not send recovery email.

Each server stores accounts and course progress in `.keystep/keystep.sqlite3`. This directory is ignored by Git. Back it up privately. To sync between devices, connect them to the **same** server over HTTPS. Separate local installations have separate databases. The server binds to loopback by default. For an HTTPS reverse proxy, pass `--secure-cookies` and bind only where the proxy can reach it. `KEYSTEP_DB` or `--database` can put the SQLite file on a persistent volume. Reserve the bundled HTTP server for local development or controlled previews.

A static hosting copy still supports guest practice. Account holders can import their own guest progress from **My Profile** into empty course histories. Typing analytics use recent first attempts, key and pair timing aggregates, and speed tests of matching durations. Existing history still loads when the newer timing fields are absent. If two devices modify the same course before syncing, Keystep rejects stale writes and shows a sync conflict.

## Project structure

- `server/` owns authenticated requests, password recovery, and the SQLite data store.
- `src/domain/analytics.js` owns typing summaries and dashboard calculations.
- `src/domain/session.js` owns input state, deadlines, and score calculation. Callers supply a monotonic time in milliseconds.
- `src/domain/progress.js` owns weak-key ranking, mastery, and placement rules.
- `src/data/content.js` owns the course and generators for benchmarks and review prompts.
- `src/data/storage.js` owns the versioned browser storage key and failure handling.
- `src/ui/` owns DOM events, navigation, keyboard guidance, and styles.
- `test/` verifies the domain without a browser.

Corrected typos retain their first-attempt penalty. WPM uses the number of correctly advanced characters divided by five and by elapsed minutes. A lesson accuracy pass requires at least 95% first-attempt accuracy. Two passes are recommended before moving on, and learners can manually choose any stage. Weak-key ranking uses the error rate on keys with three or more first attempts. Fixed-duration tests share a rotating passage bank. My Progress compares runs of the same duration and tracks your 30 and 40 WPM results.

## Coder practice

In **Practice**, turn the **Coder practice** switch on to choose from 78 topics, with 15 snippets per topic (1,170 total). The Python, MySQL, and JavaScript tracks are organized from basics through advanced topics. Symbols, HTML/CSS, and JSON have their own tracks. Choose a track, topic, and snippet. Every topic keeps its original example and adds two approaches practiced across seven scenarios. Each variation explains what to look for, and completion is tracked per snippet. Open **Expected result and technical explanation** to compare your prediction with the output, an inspected value, or example query rows and see a line-by-line explanation. SQL results illustrate the snippets with synthetic data. Live MySQL plans and results depend on your server and tables. Type the code exactly, using spaces to indent and Enter at each line-break marker. Advanced sets use a Keystep practice target of 60 WPM with 98% first-attempt accuracy. Coder sessions are saved in history and have separate completion counts. Turn the switch off to return to regular typing.

## Typing Coach

Choose a practice path for everyday typing, office work, or job-test preparation. A coaching round measures one key or letter pair in a baseline passage, gives you a targeted drill, then checks the same skill in a different passage. Finish an unfinished round from Typing Coach. The weekly report compares the last seven local calendar days with the seven before them. It compares speed and accuracy using one-minute tests only.

## Excel course

Choose Excel in the sidebar for 20 exercises across beginner foundations, office workflows, formulas and reporting, advanced analysis, and timed job practice. The original four exercises include XLSX workbooks. The remaining exercises include starter and solution CSV files. Open CSVs in Excel and save a copy as XLSX to retain tables, formatting, PivotTables, or charts. Compare your results with the check in each exercise. Excel progress is saved separately in your browser.

## Python course

Choose Python in the sidebar for 22 core modules and 52 exercises. Download and edit a starter `.py` file, then run it from a terminal with `py -3 filename.py` on Windows or `python3 filename.py` on macOS or Linux. Each module includes a worked example, an output prediction, and an animation that highlights the relevant code lines and shows changing values. Each script includes checks that show expected and actual values on failure. Download the solution when you want to compare approaches. Python exercises use only the standard library, and completion is saved separately in the browser.

## Office Assistant assessment

Open **Job Practice**, choose Version A or B, and take the one-minute workplace typing test at 30 or 40 WPM. Download the matching invoice workbook. Complete E4:E11 and E14:E16, recalculate, and save the workbook as `.xlsx` in Excel. Select the saved copy and choose **Check workbook**. Keystep reads the saved cell values locally, shows a cell-by-cell score, and links to the lesson for the first result to review. Use the other version to retry with different data. The workbook stays in your browser. Your account or guest history stores the score and check statuses.
