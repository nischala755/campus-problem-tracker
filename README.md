# Campus Problem Tracker

A small browser app for the Think Like A Builder course project. It records a campus problem, who is affected, a desired outcome, an assumption to test, and one next action. Reports can move from **open** to **testing** to **improved**.

## Run

From this folder, run `python -m http.server 8000` and open `http://localhost:8000`. No packages or online database are needed. Reports are stored in this browser's local storage, so they are not shared across devices.

## Check

Run `npm test` for the report data checks. In the browser, add a report, change its status, and reload to confirm it stays saved.

## Next step

Ask a few students which campus issue matters most, then use their feedback to improve the fields or workflow.

## What I learned

Starting with one report and one status change made the app usable quickly. Keeping data in the browser made the first version simple, while also showing that a shared version would need a hosted database.

