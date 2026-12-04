# CLAUDE.md – "Daily Activity Tracker" for Zepp OS (Amazfit)

## Goal
Build a Zepp OS Mini Program (device app only, no phone companion) that
times daily activities: Work, Study, Eat, Exercise, Sleep. It saves
sessions locally and shows a summary of total hours per activity.

## Tech and constraints
- Platform: Zepp OS Mini Program, JavaScript, API_LEVEL 3.0 style imports
  (`@zos/ui`, `@zos/router`, `@zos/storage`, `@zos/device`, `@zos/interaction`).
- Scaffolding: Zeus CLI (`zeus create`), test in the Zepp simulator.
- Target device: Amazfit Bip 6 (square, 390x450, Zepp OS 5.0,
  API level 4.2). app.json `designWidth`: 390. Square screen, so the
  list can use the full width with no round-screen padding. In
  `targets`, use the Bip 6 deviceSource codes (9765120, 9765121, 10158337).
  The same layout should fit other 390x450 square watches (Active 2 Square,
  Active, GTS 4). Use `getDeviceInfo()` for width/height. Don't hardcode pixels; scale from a
  `designWidth` set in app.json.
- Keep app.json `targets` and `designWidth` correct for the device.
- No network, no Side Service, no Settings App.
- Persistence: `LocalStorage` from `@zos/storage`. If the API level
  doesn't support it, use `localStorage` from `@zos/storage`.
  Verify against the current docs before coding.
- Dark theme: black background, light-blue titles, orange accents/icons,
  white text. It should look like a stock Fitbit-style "Shortcuts" list.
- Prefer small files. Separate style from logic
  (`index.page.js` and `index.style.js`).
- Do not invent APIs. If unsure, check https://docs.zepp.com and say so.

## Suggested structure
.
├── app.js
├── app.json                 # pages: home, activity, confirm, summary
├── assets/<device>/         # icons
├── page/
│   ├── home/index.page.js + index.style.js
│   ├── activity/index.page.js + index.style.js
│   ├── confirm/index.page.js + index.style.js
│   └── summary/index.page.js + index.style.js
└── utils/
    ├── storage.js           # load/save sessions, totals
    ├── time.js              # format HH:MM:SS, durations
    └── constants.js         # activity list, colors

## Screens

### 1. Landing screen (page/home) – "Activities"
- Title text "Activities" at the top (replaces "Shortcuts").
- A vertically scrollable list (SCROLL_LIST or a scrolling layout)
  with 5 rows: Work, Study, Eat, Exercise, Sleep.
- Each row: orange icon on the left, white label, thin divider below.
- Tapping a row goes to the Activity screen with param `{ activity: "Work" }`.
- Add a 6th row, "Summary", at the bottom of the list. It opens screen 3.

### 2. Activity screen (page/activity)
- Activity label at the top (e.g. "Work").
- Large stopwatch in the middle (HH:MM:SS, updates every second or faster).
- Two buttons on the right side: top right and bottom right.

State machine (single source of truth):

| State     | Top-right | Bottom-right | Stopwatch |
|-----------|-----------|--------------|-----------|
| IDLE      | Start     | Cancel       | 00:00:00, stopped |
| RUNNING   | Pause     | End          | counting |
| PAUSED    | Continue  | End          | frozen |

Transitions:
- IDLE + Start → RUNNING (record start timestamp).
- IDLE + Cancel → go back to Landing.
- RUNNING + Pause → PAUSED (add elapsed time to accumulated total).
- PAUSED + Continue → RUNNING (new start timestamp).
- RUNNING or PAUSED + End → Confirm screen, passing activity and
  total elapsed seconds.

Implementation notes:
- Compute elapsed from timestamps: `accumulatedMs + (Date.now() - segmentStart)`.
  Don't count ticks, because that drifts.
- Use `setInterval` for display refresh. Clear it on pause and on page destroy.
- Keep the screen on while RUNNING (use the `@zos/display` pause-drop-wrist /
  auto-brightness APIs if available). Verify the exact API in the docs.
- Handle the system back gesture. In RUNNING or PAUSED, treat it as End or
  ignore it. Don't lose the data silently.
- Consider persisting the in-progress session so the timer survives the app
  being killed. This is optional; add it after the basics work.

### 2b. Confirm screen (page/confirm)
- Text: activity name plus the formatted duration.
- Top-right button: **Save**. Bottom-right button: **Discard**.
- Save: append a session record to storage, then go to Landing
  (replace the history so back doesn't return to the stopwatch).
- Discard: don't store anything, then go to Landing.

### 3. Summary screen (page/summary)
- Title "Summary".
- Lists each activity with its total time (hours and minutes, e.g. "2h 15m").
- Sort toggle button: "By hours" (descending total) and "A–Z" (alphabetical).
  Default is by hours.
- Activities with zero time still appear (at the bottom when sorted by hours).
- Optional: a "Today" and "All time" toggle. Build all-time first.

## Data model (LocalStorage)
Key `sessions`: JSON array of
{ "activity": "Work", "start": 1764800000000, "durationSec": 3600 }

Helper functions in utils/storage.js:
- `addSession(activity, startMs, durationSec)`
- `getSessions()`
- `getTotals()` → `{ Work: sec, Study: sec, ... }`

Store as a JSON string, since values may be primitive-only.
Use a try/catch around JSON.parse.

## Definition of done
1. The Landing list scrolls and shows all 5 activities (plus Summary).
2. The button labels and transitions match the state table exactly.
3. Save adds time to the totals. Discard and Cancel add none.
4. The Summary sorts correctly in both modes and survives an app restart.
5. No leaked timers. No crash when back is pressed in any state.

## Working style for Claude
- Work in small steps: scaffold, then Landing, then Activity state machine,
  then Confirm and storage, then Summary.
- After each step, give me the exact files changed and how to run
  and test them in the simulator (`zeus dev`).
- Explain any API you're unsure about instead of guessing.
- Keep code simple and commented only where it isn't obvious.