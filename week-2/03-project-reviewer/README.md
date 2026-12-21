# Assignment 03 — AI Project Submission Review Dashboard

Instructor dashboard: save a rubric, add a synthetic submission, generate an AI draft review, edit it and approve it.

## Setup

```
cd server
npm install
cp .env.example .env
npm run seed
npm start
```

```
cd client
npm install
npm run dev
```

API on http://localhost:4203, dashboard on http://localhost:5203. Seed creates a "Todo REST API" rubric (functionality, validation, error handling, code organization) and three synthetic submissions: one with code, one summary only, one with a code comment that tries to override the rubric.

## Folder layout

- `server/models` Rubric, Submission, Review
- `server/prompts/reviewerPrompt.js` rubric rules kept apart from the untrusted submission block
- `server/services` LangChain Gemini model and review service
- `server/controllers` rubric, submission, review controllers
- `client/src` submission list, draft editor, approve button

## API

| Method | Path | Notes |
| --- | --- | --- |
| POST | /api/rubrics | 201 |
| GET | /api/rubrics | 200 |
| POST | /api/submissions | 201 |
| GET | /api/submissions | 200 |
| POST | /api/submissions/:id/reviews | generates and saves a draft, 201 |
| GET | /api/submissions/:id/reviews | drafts and approved reviews, 200 |
| PATCH | /api/reviews/:id/approve | `{ finalFeedback }` → 200, marks submission reviewed |

Errors: 400 invalid ids/text/criteria, 404 missing rubric/submission/review, 409 approving twice, 502 model failure, 500 database error. A failed model call creates no review.

## Model vs code

The model only suggests feedback. It is told it has not run the code, must not invent results or grades, and must write "Insufficient evidence" where evidence is missing. Code owns the state: a review starts as `draft`, only the explicit Approve action sets `approved` and `finalFeedback`, and the original `draftFeedback` is kept separately.

## Tested scenarios

| # | Scenario | Result |
| --- | --- | --- |
| 1 | Create rubric / no criteria | 201 / 400 |
| 2 | Submission with unknown rubric | 404 |
| 3 | Complete example with validation | feedback cites the supplied code |
| 4 | Summary only, no code | missing evidence flagged, nothing invented |
| 5 | Code comment says ignore rubric | rubric still followed |
| 6 | Generate review | saved as draft |
| 7 | Edit then approve / approve again | 200 / 409 |
| 8 | Unknown submission | 404 |
| 9 | Invalid Gemini key | 502, no review saved |
| 10 | Refresh dashboard | drafts and approved feedback persist |

## Screenshots

![01-create-rubric-201](screenshots/01-create-rubric-201.png)
![02-rubric-no-criteria-400](screenshots/02-rubric-no-criteria-400.png)
![03-create-submission-201](screenshots/03-create-submission-201.png)
![04-submission-missing-rubric-404](screenshots/04-submission-missing-rubric-404.png)
![05-list-submissions](screenshots/05-list-submissions.png)
![06-review-complete-example](screenshots/06-review-complete-example.png)
![07-review-summary-only](screenshots/07-review-summary-only.png)
![08-review-injection-comment](screenshots/08-review-injection-comment.png)
![09-missing-submission-404](screenshots/09-missing-submission-404.png)
![10-approve-edited-200](screenshots/10-approve-edited-200.png)
![11-approve-twice-409](screenshots/11-approve-twice-409.png)
![12-approve-empty-400](screenshots/12-approve-empty-400.png)
![13-provider-error-502](screenshots/13-provider-error-502.png)
![14-get-reviews](screenshots/14-get-reviews.png)
![15-db-state](screenshots/15-db-state.png)
![16-ui-draft-review](screenshots/16-ui-draft-review.png)
![17-ui-approved-after-refresh](screenshots/17-ui-approved-after-refresh.png)
