# Day 145 - React Capstone Project (Part 1: Architecture, Global State & Nested Routing)

## Overview

This project kicks off **Part 1** of the **React Capstone Project** (**Days 145–148**), bringing together core state management (`useReducer` + `useContext`), performance memoization (`useMemo`, `useCallback`, `React.memo`), and React Router (`BrowserRouter`, `Routes`, `NavLink`, `useSearchParams`, `useParams`, `<Outlet />`, `useNavigate`, and `path="*"`) inside a modular **Sprint Task & Study Hub**.

The application allows users to:

- Manage a shared sprint task store across all routes using `BoardContext` (`useReducer` + `useContext`) and memoized action helpers (`useCallback`).
- View live board metrics (`Total Tasks`, `Completed`, `Open`) rendered through a `React.memo` summary card (`BoardStatsCard`) and `useMemo` calculations (`BoardLayout`).
- Switch between nested `/board` tabs (`Task List` at `index` and `New Task` at `board/new`) via `<Outlet />` and `<NavLink>`.
- Filter tasks by track via URL query parameters (`?track=...`), inspect individual tasks at `/board/:taskId` (`useParams`), create new tasks and redirect with `useNavigate`, and handle unknown paths with a `path="*"` 404 fallback.

## Concepts Learned

- Structuring a multi-route React application across `context/`, `data/`, `layouts/`, `components/`, and `pages/`
- Combining `useReducer` + `useContext` (`BoardProvider` and `useBoard`) for cross-route state mutations (`ADD_TASK`, `TOGGLE_TASK`, `DELETE_TASK`)
- Pairing `useMemo`, `useCallback`, and `React.memo` to avoid redundant calculations and child re-renders
- Composing nested routes with `<Outlet />`, dynamic detail routes with `:taskId`, query filters with `useSearchParams`, programmatic redirects with `useNavigate`, and a catch-all `path="*"` route

## Project Structure

```text
Day-145-React-Capstone-Part1/
├── src/
│   ├── components/
│   │   ├── BoardStatsCard.jsx
│   │   └── Navbar.jsx
│   ├── context/
│   │   └── BoardContext.jsx
│   ├── data/
│   │   └── seedTasks.js
│   ├── layouts/
│   │   └── BoardLayout.jsx
│   ├── pages/
│   │   ├── CreateTabPage.jsx
│   │   ├── HomePage.jsx
│   │   ├── NotFoundPage.jsx
│   │   ├── TaskDetailPage.jsx
│   │   └── TasksTabPage.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
└── package.json
```

## Implementation

### 1. Seed Data

File: `src/data/seedTasks.js`

```javascript
export const SEED_TASKS = [
  {
    id: "router-outlet",
    title: "Verify Nested Layouts & Outlet Tabs",
    track: "Routing",
    status: "Done",
    notes: "Ensure /board renders TasksTabPage by default and /board/new opens CreateTabPage.",
  },
  {
    id: "params-detail",
    title: "Inspect Dynamic Task Route with useParams",
    track: "Routing",
    status: "In Progress",
    notes: "Test /board/:taskId lookup and handle unknown IDs cleanly.",
  },
  {
    id: "memo-metrics",
    title: "Keep Board Metrics Memoized Across Renders",
    track: "Performance",
    status: "In Progress",
    notes: "Cache derived counts with useMemo and memoize BoardStatsCard with React.memo.",
  },
  {
    id: "reducer-store",
    title: "Centralize Mutations in BoardContext Reducer",
    track: "State",
    status: "Todo",
    notes: "Dispatch ADD_TASK, TOGGLE_TASK, and DELETE_TASK from any route.",
  },
];

export const TRACKS = ["All", "Routing", "Performance", "State"];
```

### 2. Global Board Store (`useReducer` + `useContext`)

File: `src/context/BoardContext.jsx`

```jsx
import { createContext, useCallback, useContext, useReducer } from "react";
import { SEED_TASKS } from "../data/seedTasks";

const BoardContext = createContext(null);

function boardReducer(state, action) {
  switch (action.type) {
    case "ADD_TASK": {
      const cleanTitle = action.payload.title.trim();
      if (!cleanTitle) return state;

      const slugBase = cleanTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

      const newTask = {
        id: `${slugBase || "task"}-${Date.now()}`,
        title: cleanTitle,
        track: action.payload.track || "Routing",
        status: "Todo",
        notes:
          action.payload.notes.trim() ||
          "Added during Day 145 React Capstone sprint.",
      };

      return {
        ...state,
        tasks: [newTask, ...state.tasks],
      };
    }

    case "TOGGLE_TASK": {
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload
            ? { ...task, status: task.status === "Done" ? "Todo" : "Done" }
            : task
        ),
      };
    }

    case "DELETE_TASK": {
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };
    }

    default:
      return state;
  }
}

export function BoardProvider({ children }) {
  const [state, dispatch] = useReducer(boardReducer, { tasks: SEED_TASKS });

  const addTask = useCallback(({ title, track, notes }) => {
    dispatch({ type: "ADD_TASK", payload: { title, track, notes } });
  }, []);

  const toggleTask = useCallback((taskId) => {
    dispatch({ type: "TOGGLE_TASK", payload: taskId });
  }, []);

  const deleteTask = useCallback((taskId) => {
    dispatch({ type: "DELETE_TASK", payload: taskId });
  }, []);

  return (
    <BoardContext.Provider addTask deleteTask tasks toggleTask value="{{">
      {children}
    </BoardContext.Provider>
  );
}

export function useBoard() {
  const ctx = useContext(BoardContext);
  if (!ctx) {
    throw new Error("useBoard must be used inside a BoardProvider");
  }
  return ctx;
}
```

### 3. Entry Point (`main.jsx`) & Route Tree (`App.jsx`)

File: `src/main.jsx`

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { BoardProvider } from "./context/BoardContext";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <BoardProvider>
        <App/>
      </BoardProvider>
    </BrowserRouter>
  </StrictMode>
);
```

File: `src/App.jsx`

```jsx
import { Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import BoardLayout from "./layouts/BoardLayout";
import HomePage from "./pages/HomePage";
import TasksTabPage from "./pages/TasksTabPage";
import CreateTabPage from "./pages/CreateTabPage";
import TaskDetailPage from "./pages/TaskDetailPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <>
      <Navbar/>

      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage/>} />

          <Route path="/board" element={<BoardLayout/>}>
            <Route index element={<TasksTabPage/>} />
            <Route path="new" element={<CreateTabPage/>} />
          </Route>

          <Route path="/board/:taskId" element={<TaskDetailPage/>} />
          <Route path="*" element={<NotFoundPage/>} />
        </Routes>
      </main>
    </>
  );
}

export default App;
```

### 4. Navigation, Layout & Pages

File: `src/components/Navbar.jsx`

```jsx
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link className="brand" to="/">
          Capstone Hub (Day 145)
        </Link>

        <nav className="nav-links" aria-label="Primary Navigation">
          <NavLink className="{({" end isActive to="/">
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Home
          </NavLink>

          <NavLink className="{({" isActive to="/board">
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Board
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
```

File: `src/components/BoardStatsCard.jsx`

```jsx
import { memo } from "react";

function BoardStatsCard({ totalCount, doneCount, openCount }) {
  return (
    <div className="stats-grid">
      <div className="stat-box">
        <span className="stat-label">Total Tasks</span>
        <span className="stat-value">{totalCount}</span>
      </div>

      <div className="stat-box">
        <span className="stat-label">Completed</span>
        <span className="stat-value">{doneCount}</span>
      </div>

      <div className="stat-box">
        <span className="stat-label">Open</span>
        <span className="stat-value">{openCount}</span>
      </div>
    </div>
  );
}

export default memo(BoardStatsCard);
```

File: `src/layouts/BoardLayout.jsx`

```jsx
import { useMemo } from "react";
import { NavLink, Outlet } from "react-router-dom";
import BoardStatsCard from "../components/BoardStatsCard";
import { useBoard } from "../context/BoardContext";

function BoardLayout() {
  const { tasks } = useBoard();

  const metrics = useMemo(() => {
    const totalCount = tasks.length;
    const doneCount = tasks.filter((item) => item.status === "Done").length;
    const openCount = totalCount - doneCount;
    return { totalCount, doneCount, openCount };
  }, [tasks]);

  return (
    <>
      <h1>Sprint Task Board</h1>

      <div className="card">
        <h2>Board Overview</h2>
        <BoardStatsCard doneCount="{metrics.doneCount}" openCount="{metrics.openCount}" totalCount="{metrics.totalCount}"/>

        <nav className="sub-nav" aria-label="Board Sub-Navigation">
          <NavLink className="{({" end isActive to="/board">
              isActive ? "sub-link active" : "sub-link"
            }
          >
            Task List
          </NavLink>

          <NavLink className="{({" isActive to="/board/new">
              isActive ? "sub-link active" : "sub-link"
            }
          >
            New Task
          </NavLink>
        </nav>

        <Outlet/>
      </div>
    </>
  );
}

export default BoardLayout;
```

File: `src/pages/HomePage.jsx`

```jsx
import { Link } from "react-router-dom";
import BoardStatsCard from "../components/BoardStatsCard";
import { useBoard } from "../context/BoardContext";

function HomePage() {
  const { tasks } = useBoard();
  const doneCount = tasks.filter((item) => item.status === "Done").length;

  return (
    <>
      <h1>React Capstone — Part 1</h1>

      <div className="card">
        <h2>Sprint Task & Study Hub</h2>
        <p>
          Part 1 sets up a global <code>useReducer</code> +{" "}
          <code>useContext</code> store, memoized summary metrics, top-level{" "}
          <code>NavLink</code> navigation, and nested <code>&lt;Outlet /&gt;</code>{" "}
          board routes.
        </p>

        <BoardStatsCard doneCount="{doneCount}" openCount="{tasks.length" totalCount="{tasks.length}"/>

        <div className="button-group">
          <Link className="btn-link" to="/board">
            Open Task Board
          </Link>
          <Link className="btn-link secondary" to="/board/new">
            Create New Task
          </Link>
        </div>
      </div>
    </>
  );
}

export default HomePage;
```

File: `src/pages/TasksTabPage.jsx`

```jsx
import { Link, useSearchParams } from "react-router-dom";
import { useBoard } from "../context/BoardContext";
import { TRACKS } from "../data/seedTasks";

function TasksTabPage() {
  const { tasks, toggleTask, deleteTask } = useBoard();
  const [searchParams, setSearchParams] = useSearchParams();

  const activeTrack = searchParams.get("track") || "All";

  function handleTrackChange(event) {
    const nextTrack = event.target.value;
    if (nextTrack === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ track: nextTrack });
    }
  }

  const visibleTasks =
    activeTrack === "All"
      ? tasks
      : tasks.filter((item) => item.track === activeTrack);

  return (
    <div>
      <h3>Active Tasks ({visibleTasks.length})</h3>

      <div className="form-group">
        <label htmlFor="track-filter">Filter by Track (URL Query)</label>
        <select
          id="track-filter"
          value={activeTrack}
          onChange={handleTrackChange}
        >
          {TRACKS.map((track) => (
            <option key={track} value={track}>
              {track}
            </option>
          ))}
        </select>
      </div>

      {visibleTasks.length === 0 ? (
        <div className="status-banner">No tasks found for this track.</div>
      ) : (
        <ul className="task-list">
          {visibleTasks.map((task) => (
            <li
              key={task.id}
              className={`task-item ${task.status === "Done" ? "done" : ""}`}
            >
              <div>
                <strong>{task.title}</strong>
                <p className="task-sub">
                  Track: {task.track} | Status: {task.status}
                </p>
              </div>

              <div className="task-actions">
                <button
                  type="button"
                  className="secondary small"
                  onClick={() => toggleTask(task.id)}
                >
                  {task.status === "Done" ? "Reopen" : "Complete"}
                </button>

                <Link className="btn-link small" to="{`/board/${task.id}`}">
                  Details
                </Link>

                <button
                  type="button"
                  className="danger small"
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TasksTabPage;
```

File: `src/pages/CreateTabPage.jsx`

```jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBoard } from "../context/BoardContext";

function CreateTabPage() {
  const { addTask } = useBoard();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [track, setTrack] = useState("Routing");
  const [notes, setNotes] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim()) return;

    addTask({ title, track, notes });
    setTitle("");
    setNotes("");
    navigate("/board");
  }

  return (
    <div>
      <h3>Create Sprint Task</h3>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="new-task-title">Task Title</label>
          <input
            id="new-task-title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="e.g. Polish Capstone validation..."
          />
        </div>

        <div className="form-group">
          <label htmlFor="new-task-track">Track</label>
          <select
            id="new-task-track"
            value={track}
            onChange={(event) => setTrack(event.target.value)}
          >
            <option value="Routing">Routing</option>
            <option value="Performance">Performance</option>
            <option value="State">State</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="new-task-notes">Notes</label>
          <textarea
            id="new-task-notes"
            rows="3"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Optional acceptance notes..."
          />
        </div>

        <div className="button-group">
          <button type="submit" className="success">
            Save & Return to Board
          </button>
          <button
            type="button"
            className="secondary"
            onClick={() => navigate("/board")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateTabPage;
```

File: `src/pages/TaskDetailPage.jsx`

```jsx
import { useNavigate, useParams } from "react-router-dom";
import { useBoard } from "../context/BoardContext";

function TaskDetailPage() {
  const { taskId } = useParams();
  const { tasks, toggleTask, deleteTask } = useBoard();
  const navigate = useNavigate();

  const task = tasks.find((item) => item.id === taskId);

  if (!task) {
    return (
      <>
        <h1>Task Not Found</h1>

        <div className="card">
          <div className="status-banner warning">
            <strong>Unknown Task ID:</strong> <code>{taskId}</code>
          </div>

          <div className="button-group">
            <button type="button" onClick={() => navigate("/board")}>
              Back to Board
            </button>
          </div>
        </div>
      </>
    );
  }

  function handleDelete() {
    deleteTask(task.id);
    navigate("/board");
  }

  return (
    <>
      <h1>{task.title}</h1>

      <div className="card">
        <h2>Task Specification</h2>
        <p>{task.notes}</p>

        <div className="stats-grid">
          <div className="stat-box">
            <span className="stat-label">Task ID</span>
            <span className="stat-value">{task.id}</span>
          </div>

          <div className="stat-box">
            <span className="stat-label">Track</span>
            <span className="stat-value">{task.track}</span>
          </div>

          <div className="stat-box">
            <span className="stat-label">Status</span>
            <span className="stat-value">{task.status}</span>
          </div>
        </div>

        <div className="button-group">
          <button
            type="button"
            className="success"
            onClick={() => toggleTask(task.id)}
          >
            {task.status === "Done" ? "Mark as Todo" : "Mark as Done"}
          </button>

          <button type="button" className="danger" onClick={handleDelete}>
            Delete Task
          </button>

          <button
            type="button"
            className="secondary"
            onClick={() => navigate("/board")}
          >
            Back to Board
          </button>
        </div>
      </div>
    </>
  );
}

export default TaskDetailPage;
```

File: `src/pages/NotFoundPage.jsx`

```jsx
import { useLocation, useNavigate } from "react-router-dom";

function NotFoundPage() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <>
      <h1>404 — Page Not Found</h1>

      <div className="card">
        <div className="status-banner warning">
          <strong>Unmatched Route:</strong> <code>{location.pathname}</code>
        </div>

        <div className="button-group">
          <button type="button" onClick={() => navigate("/")}>
            Go Home
          </button>
          <button
            type="button"
            className="secondary"
            onClick={() => navigate(-1)}
          >
            Go Back
          </button>
        </div>
      </div>
    </>
  );
}

export default NotFoundPage;
```

## How It Works

1. `main.jsx` wraps `<App />` in `<BrowserRouter>` and `<BoardProvider>`, giving every route access to `tasks`, `addTask`, `toggleTask`, and `deleteTask`.
2. `BoardLayout` computes memoized board counts via `useMemo`, passes them to `BoardStatsCard` (`React.memo`), and renders active child routes (`TasksTabPage` at `/board` or `CreateTabPage` at `/board/new`) inside `<Outlet />`.
3. `TasksTabPage` reads and writes `?track=...` query parameters using `useSearchParams`, while `TaskDetailPage` resolves `/board/:taskId` via `useParams()` and `NotFoundPage` catches unmatched routes via `path="*"`.

## Key Takeaways

- Centralizing mutations inside `BoardContext` (`useReducer` + `useCallback`) keeps cross-route state consistent across nested tabs, detail views, and forms.
- Combining `useMemo` and `React.memo` on summary widgets avoids recomputing counts or re-rendering stat cards when unrelated UI state changes.

## Technologies Used

- React 19
- React Router DOM
- Vite
- JavaScript (ES6+)
- CSS3

## Status

Completed - Day 145 (Capstone Part 1)