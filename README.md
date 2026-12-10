# Keystep

Keystep is an English QWERTY typing tutor for physical keyboards. It runs as a static web app and saves results in the current browser.

## Run locally

Clone the repository or download and extract its ZIP. Open a terminal in the project folder, the one containing `index.html`.

To run the app, use Python 3 and a modern browser. Python's built-in HTTP server serves the static files:

| Platform | Command |
| --- | --- |
| macOS or Linux | `python3 -m http.server 3000 --bind 127.0.0.1` |
| Windows | `py -3 -m http.server 3000 --bind 127.0.0.1` |

Open http://localhost:3000 in your browser. Keep the terminal open while practicing. Press Ctrl+C in the terminal to stop the server.

Keystep has zero third-party runtime dependencies. Setup requires no `pip install`, `requirements.txt`, `npm install`, or environment variables. The Excel workbooks are included in `workbooks/`. Open them in Excel or a compatible spreadsheet app.

### Run the tests

With Node.js 20 or later, run `npm test` from the project folder. Node.js is only needed for the tests or the optional npm start script.

## Project structure

- `src/domain/session.js` owns input state, deadlines, and score calculation. Callers supply a monotonic time in milliseconds.
- `src/domain/progress.js` owns weak-key ranking, mastery, and placement rules.
- `src/data/content.js` owns the course and generators for benchmarks and review prompts.
- `src/data/storage.js` owns the versioned browser storage key and failure handling.
- `src/ui/` owns DOM events, navigation, keyboard guidance, and styles.
- `test/` verifies the domain without a browser.

Corrected typos retain their first-attempt penalty. WPM uses the number of correctly advanced characters divided by five and by elapsed minutes. A lesson accuracy pass requires at least 95% first-attempt accuracy. Two passes are recommended before moving on, and learners can manually choose any stage. Weak-key ranking uses the error rate on keys with three or more first attempts. Fixed-duration tests share a rotating passage bank, and the progress page compares one-minute runs for its best-speed metric.

## Excel course

Choose Excel in the sidebar for 20 exercises across beginner foundations, office workflows, formulas and reporting, advanced analysis, and timed job practice. The original four exercises include XLSX workbooks. The remaining exercises include starter and solution CSV files. Open CSVs in Excel and save a copy as XLSX to retain tables, formatting, PivotTables, or charts. Compare your results with the check in each exercise. Excel progress is saved separately in your browser.

## Python course

Choose Python in the sidebar for 22 core modules and 52 exercises. Download and edit a starter `.py` file, then run it from a terminal with `py -3 filename.py` on Windows or `python3 filename.py` on macOS or Linux. Each module includes a worked example, an output prediction, and an animation that highlights the relevant code lines and shows changing values. Each script includes checks that show expected and actual values on failure. Download the solution when you want to compare approaches. Python exercises use only the standard library, and completion is saved separately in the browser.
