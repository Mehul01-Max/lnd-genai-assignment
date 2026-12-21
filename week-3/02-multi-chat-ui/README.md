# Assignment 02 — Multi-Conversation AI Chat UI

React chat UI with New Chat and chat switching. It talks to the Map-backed tutor from [Assignment 01](../01-memory-tutor).

## Setup

Start the tutor backend first (`week-3/01-memory-tutor`, port 4301), then:

```
npm install
npm run dev
```

Open http://localhost:5302. Vite proxies `/api` to `http://localhost:4301` (set `API_URL` to change it).

## How it works

- State: `chats` (object keyed by id with `{ id, title, messages }`), `activeId`, `prompt`, `pending`, `error`.
- IDs come from `crypto.randomUUID()` in the lazy `useState` initializer and in the New Chat handler, never per request.
- The title is the first message cut to 40 characters.
- The chat id is captured before `await`, and the reply is added to that chat only.
- While a request is pending, Send, New Chat and switching are disabled.
- A failed request shows an error and adds no messages.

UI state lives in the browser, history used by the model lives in the server's Map, and the model only sees what the server sends for that one id. Refreshing the page clears the local chat list; nothing is persisted.

## Tested scenarios

| # | Scenario | Result |
| --- | --- | --- |
| 1 | Chat A, two messages | same UUID in both requests |
| 2 | New chat B | new id, empty transcript |
| 3 | Ask in B about A | no A history used |
| 4 | Switch back to A | transcript restored, same id |
| 5 | Switch while loading | buttons disabled |
| 6 | Empty input | error, no request |
| 7 | Backend 502 | error shown, no fake reply |
| 8 | Refresh | chat list gone |

## Screenshots

![01-chat-a-two-messages](screenshots/01-chat-a-two-messages.png)
![02-new-chat-b-blank](screenshots/02-new-chat-b-blank.png)
![03-chat-b-no-history-from-a](screenshots/03-chat-b-no-history-from-a.png)
![04-switch-back-to-a-restored](screenshots/04-switch-back-to-a-restored.png)
![05-switching-blocked-while-loading](screenshots/05-switching-blocked-while-loading.png)
![06-follow-up-in-a](screenshots/06-follow-up-in-a.png)
![07-empty-input-error](screenshots/07-empty-input-error.png)
![08-network-requests](screenshots/08-network-requests.png)
![09-refresh-clears-local-chats](screenshots/09-refresh-clears-local-chats.png)
![10-backend-502-error](screenshots/10-backend-502-error.png)
