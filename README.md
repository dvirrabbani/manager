# Manager — Todo List (React + TypeScript)

A simple, local-first Todo List manager built with **React + TypeScript** and persisted to **localStorage**. This project implements a minimal, easy-to-extend todo app with clear separation of concerns and typed models.

---

## ✅ Features

- Add todos (press Enter or click **Add**) ✍️
- Toggle completion state (checkbox) ✅
- Delete single todos (✕) 🗑️
- Clear completed todos and Reset all todos 🔁
- Persisted in browser **localStorage** (no backend required) 💾

---

## 🎯 Design decisions & notes

- **Framework**: React + TypeScript for type safety and component-based structure.
- **Persistence**: localStorage using a reusable `useLocalStorage` hook (`src/hooks/useLocalStorage.ts`). Simple and no backend required for this phase.
- **IDs**: `uuid` is used for stable, unique ids.
- **Components**: `TodoApp` (main app) and `TodoItem` (individual item) under `src/components/`.
- **Model**: Typed `Todo` model in `src/types/todo.ts`.
- **Styling**: Lightweight CSS in `src/App.css`
- **Simplicity**: Focused on a small, testable surface (CRUD + persistence) to make future extensions easier.

---

## 🛠️ Local development

1. Prerequisite: Node.js **v20.19+** or **v22.12+** (Vite requirement).
2. Install dependencies:

```bash
npm install
```

3. Start dev server:

```bash
npm run dev
```

4. Build for production:

```bash
npm run build
```

5. Lint:

```bash
npm run lint
```

---
