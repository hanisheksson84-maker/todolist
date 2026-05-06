# Todo App

A minimal React todo app that saves todos in localStorage.

## Features

- Hardcoded initial todos fetched from [random-todos API](https://random-todos.azurewebsites.net/api-docs/)
- Add new todos
- Toggle completion state
- Delete todos
- Persist todos in localStorage

## Tech Stack

- React 19
- Vite
- Simple hook to manage todo state
- localStorage for persistence

## Project Structure

```
src/
├── App.jsx
├── hooks/
│   └── useTodos.js
├── components/
│   ├── TodoInput.jsx
│   ├── TodoList.jsx
│   └── TodoItem.jsx
├── index.css
└── main.jsx
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## localStorage

Todo items are saved automatically in the browser using `localStorage`, so they remain available after a page refresh.
