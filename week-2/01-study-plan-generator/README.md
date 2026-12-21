# Assignment 01 — Personalized AI Study Plan Generator

StudyPilot-style app with a StudyGoal and StudyPlan model. Students preview an AI plan, edit it if they want, and save it only when they confirm.

## Setup

```
cd server
npm install
cp .env.example .env
npm run seed
npm test
npm start
```

```
cd client
npm install
npm run dev
```

API runs on http://localhost:4201, React app on http://localhost:5201. MongoDB must be running locally. `npm run seed` creates four synthetic goals (React goal 4 days away, one due today, one in the past, one 45 days away).

## Folder layout

- `server/models` StudyGoal, StudyPlan
- `server/prompts/plannerPrompt.js` planner system prompt and goal context
- `server/services` LangChain Gemini model and planner service
- `server/controllers` goal and plan controllers
- `server/utils/dates.js` inclusive UTC day count and 1–30 day rule (tested in `server/tests`)
- `client/src/App.jsx` Plans page with preview, regenerate, edit and confirm

## API

| Method | Path | Notes |
| --- | --- | --- |
| GET | /api/goals | list goals |
| POST | /api/goals | create goal |
| PUT | /api/goals/:id | edit goal (changes updatedAt) |
| GET | /api/plans?goalId= | saved plans |
| POST | /api/plans/preview | `{ goalId }` → 200 `{ goalId, days, availableHours, goalVersion, previewId, generatedPlan }`, saves nothing |
| POST | /api/plans/confirm | `{ goalId, goalVersion, generatedPlan, previewId }` → 201 saved StudyPlan with `source: "ai"` |

Errors: 400 malformed input, past deadline or over 30 days; 404 missing goal; 409 goal edited after preview or preview already confirmed; 502 model failure or empty output; 500 database error.

## What the model does vs what the code enforces

The model only writes the plan text. JavaScript fetches the goal from MongoDB, counts the days, rejects bad deadlines before any model call, checks the goal version on confirm and decides what gets saved. A prompt can ask the model to respect the time budget, but it cannot guarantee it, so hard rules (dates, 30-day limit, stale previews, duplicates) live in code. Confirm never calls Gemini again; the saved text is the student-approved draft.

Bonus: `previewId` is stored with a unique index, so confirming the same preview twice returns 409.

## Tested scenarios

| # | Scenario | Result |
| --- | --- | --- |
| 1 | React goal, 4 days away, 1.5 h/day | 5 days, 7.5 hours |
| 2 | Deadline today | 1 day plan |
| 3 | Past deadline / 45 days away | 400, no model call |
| 4 | Invalid id / unknown id | 400 / 404 |
| 5 | Preview and regenerate | no StudyPlan documents created |
| 6 | Confirm preview | 201, one plan with correct goalId |
| 7 | Confirm same preview again | 409 |
| 8 | Goal edited after preview | 409 |
| 9 | Invalid Gemini key | 502, nothing saved |
| 10 | Blank plan / malformed JSON | 400 |

## Screenshots

![01-preview-5-days](screenshots/01-preview-5-days.png)
![02-deadline-today-1-day](screenshots/02-deadline-today-1-day.png)
![03-past-deadline-400](screenshots/03-past-deadline-400.png)
![04-over-30-days-400](screenshots/04-over-30-days-400.png)
![05-invalid-id-400](screenshots/05-invalid-id-400.png)
![06-unknown-id-404](screenshots/06-unknown-id-404.png)
![07-regenerate-preview](screenshots/07-regenerate-preview.png)
![08-db-after-previews](screenshots/08-db-after-previews.png)
![09-confirm-201](screenshots/09-confirm-201.png)
![10-confirm-twice-409](screenshots/10-confirm-twice-409.png)
![11-blank-plan-400](screenshots/11-blank-plan-400.png)
![12-edit-goal](screenshots/12-edit-goal.png)
![13-stale-preview-409](screenshots/13-stale-preview-409.png)
![14-model-failure-502](screenshots/14-model-failure-502.png)
![15-db-final](screenshots/15-db-final.png)
![16-invalid-json-400](screenshots/16-invalid-json-400.png)
![17-ui-preview](screenshots/17-ui-preview.png)
![18-ui-saved-plan](screenshots/18-ui-saved-plan.png)
![19-ui-past-deadline-error](screenshots/19-ui-past-deadline-error.png)
