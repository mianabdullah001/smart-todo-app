# ANSWERS

## 1. How to run

### Install Dependencies

npm install

### Run Project

npm run dev
---

## 2. Stack Choice

I selected React.js because it allows reusable component-based development and provides fast UI updates using state management.

Tailwind CSS was used for fast and responsive UI styling.

LocalStorage was chosen because this project only required lightweight persistent storage without needing a backend server.

A worse choice would have been using a full backend database stack for such a small application because it would add unnecessary complexity.

---

## 3. One Real Edge Case

Edge Case:
Preventing users from adding empty todos.

File:
App.jsx

Code:

```js
if (text.trim() === '') return

Without this handling, users could create blank todos which would reduce usability and data quality.