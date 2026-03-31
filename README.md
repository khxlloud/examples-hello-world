# TaskFlow OS

A lightweight browser-based project management workspace powered by Supabase and a simple Node.js AI bridge. This repository includes:

- `index.html`: Single-page application implementing tasks, notes, schedule, team profiles, AI assistant, Pomodoro timer, etc.
- `server.js`: Express backend used only for secure AI request handling.
- `package.json`: Node dependencies and scripts.

## New Features & Improvements

* ✅ **Global loader fixes** – multiple safety nets ensure the splash screen never hangs.
* 🎨 **Theme persistence** – dark/light preference saved in `localStorage`.
* 🧹 **Clear completed tasks** button and command palette entry (Ctrl+Shift+D).
* ⬇️ **Export tasks to CSV** from UI or command palette (Ctrl+E).
* 🔁 **Offline support** – tasks cached locally and used when Supabase is unreachable.
* 🚨 **Overdue highlighting** – red pulsing border and due-date tag for past tasks, plus toast alerts on render.
* 🧠 **Better search** – title, description, assignee, and priority are indexed.
* ⚡ **Command palette enhancements** – added shortcuts and new commands.
* 🎯 **Drag & drop kanban with state and persistence.**
* 🔄 **Keyboard shortcuts** for many actions.
* 🛡️ **Server improvements** – API key pulled from environment, warning when missing.

## Running Locally

```powershell
# install dependencies
npm install

# start frontend by opening index.html in a browser (or serve via a simple HTTP server)

# start AI bridge
env AI_API_KEY=yourkey npm run dev   # or "npm start" for production
```

## Notes

- The Supabase URL/API key in `index.html` is for demonstration; use your own project for production.
- Store a stronger AI provider key in `AI_API_KEY` before launching the backend.

Enjoy the revamped TaskFlow OS! 🚀
