# Day 146 - React Capstone Project (Part 2: `localStorage` Persistence, Search, Status Filter & Bulk Actions)

## Overview

This project advances **Part 2** of the **React Capstone Project** (**Days 145–148**) by adding automatic **`localStorage` persistence** to `BoardContext`, combining **text search (`?q=`), track (`?track=`), and status (`?status=`)** filtering through `useSearchParams`, and introducing bulk board management actions (`CLEAR_DONE` and `RESET_DEMO`).

The application allows users to:

- Persist sprint tasks automatically to `localStorage` on every state change and restore them cleanly on page reload.
- Filter tasks simultaneously by search query (`title` or `notes`), `track`, and `status` while keeping active parameters synced in the URL query string.
- Clear all completed (`Done`) tasks in one click or restore the default seed tasks anytime.

## Concepts Learned

- Initializing `useReducer` safely from `localStorage` with `try/catch` guards and syncing updates inside `useEffect`
- Managing multiple URL query parameters (`q`, `track`, `status`) via `URLSearchParams` and `useSearchParams`
- Extending a `useReducer` action switch with bulk operations (`CLEAR_DONE` and `RESET_DEMO`) wrapped in `useCallback`

## Project Structure

```text
Day-146-React-Capstone-Part2/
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

### 1. Seed Data & Filter Lists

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
    id: "local-storage-sync",
    title: "Persist Tasks to localStorage Automatically",
    track: "State",
    status: "Todo",
    notes: "Save tasks whenever state changes and restore them cleanly on page reload.",
  },
];

export const TRACKS = ["All", "Routing", "Performance", "State"];
export const STATUSES = ["All", "Todo", "In Progress", "Done"];
```

### 2. Persistent `BoardContext` (`useReducer` + `useEffect` + `localStorage`)

File: `src/context/BoardContext.jsx`

```jsx
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
} from "react";
import { SEED_TASKS } from "../data/seedTasks";

const BoardContext = createContext(null);
const STORAGE_KEY = "capstone_sprint_tasks_day146";

function loadInitialTasks() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED_TASKS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_TASKS;
  } catch {
    return SEED_TASKS;
  }
}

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
        id: `${slugBase \vert{}\vert{} "task"}-${Date.now()}`,
        title: cleanTitle,
        track: action.payload.track || "Routing",
        status: "Todo",
        notes:
          action.payload.notes.trim() ||
          "Added during Day 146 React Capstone sprint.",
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

    case "CLEAR_DONE": {
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.status !== "Done"),
      };
    }

    case "RESET_DEMO": {
      return {
        ...state,
        tasks: SEED_TASKS,
      };
    }

    default:
      return state;
  }
}

export function BoardProvider({ children }) {
  const [state, dispatch] = useReducer(
    boardReducer,
    undefined,
    () => ({ tasks: loadInitialTasks() })
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.tasks));
    } catch {
      // Ignore storage quota or privacy mode errors
    }
  }, [state.tasks]);

  const addTask = useCallback(({ title, track, notes }) => {
    dispatch({ type: "ADD_TASK", payload: { title, track, notes } });
  }, []);

  const toggleTask = useCallback((taskId) => {
    dispatch({ type: "TOGGLE_TASK", payload: taskId });
  }, []);

  const deleteTask = useCallback((taskId) => {
    dispatch({ type: "DELETE_TASK", payload: taskId });
  }, []);

  const clearDoneTasks = useCallback(() => {
    dispatch({ type: "CLEAR_DONE" });
  }, []);

  const resetDemoTasks = useCallback(() => {
    dispatch({ type: "RESET_DEMO" });
  }, []);

  return (
    <BoardContext.Provider addTask clearDoneTasks deleteTask resetDemoTasks tasks toggleTask value="{{">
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

### 3. Multi-Criteria Filtering & Bulk Actions (`TasksTabPage.jsx`)

File: `src/pages/TasksTabPage.jsx`

```jsx
import { Link, useSearchParams } from "react-router-dom";
import { useBoard } from "../context/BoardContext";
import { STATUSES, TRACKS } from "../data/seedTasks";

function TasksTabPage() {
  const { tasks, toggleTask, deleteTask, clearDoneTasks, resetDemoTasks } =
    useBoard();
  const [searchParams, setSearchParams] = useSearchParams();

  const activeTrack = searchParams.get("track") || "All";
  const activeStatus = searchParams.get("status") || "All";
  const searchQuery = searchParams.get("q") || "";

  function updateFilters(nextTrack, nextStatus, nextQuery) {
    const params = new URLSearchParams();
    if (nextTrack && nextTrack !== "All") params.set("track", nextTrack);
    if (nextStatus && nextStatus !== "All") params.set("status", nextStatus);
    if (nextQuery && nextQuery.trim() !== "") params.set("q", nextQuery);
    setSearchParams(params);
  }

  const visibleTasks = tasks.filter((item) => {
    const matchesTrack = activeTrack === "All" || item.track === activeTrack;
    const matchesStatus =
      activeStatus === "All" || item.status === activeStatus;
    const matchesQuery =
      item.title.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
      item.notes.toLowerCase().includes(searchQuery.trim().toLowerCase());
    return matchesTrack && matchesStatus && matchesQuery;
  });

  const doneCount = tasks.filter((item) => item.status === "Done").length;

  return (
    <div>
      <h3>Filtered Tasks ({visibleTasks.length})</h3>

      <div className="form-group">
        <label htmlFor="task-search">Search Title or Notes (?q=)</label>
        <input
          id="task-search"
          type="text"
          value={searchQuery}
          onChange={(e) =>
            updateFilters(activeTrack, activeStatus, e.target.value)
          }
          placeholder="Search tasks..."
        />
      </div>

      <div className="filter-grid">
        <div className="form-group">
          <label htmlFor="track-filter">Track (?track=)</label>
          <select
            id="track-filter"
            value={activeTrack}
            onChange={(e) =>
              updateFilters(e.target.value, activeStatus, searchQuery)
            }
          >
            {TRACKS.map((track) => (
              <option key={track} value={track}>
                {track}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="status-filter">Status (?status=)</label>
          <select
            id="status-filter"
            value={activeStatus}
            onChange={(e) =>
              updateFilters(activeTrack, e.target.value, searchQuery)
            }
          >
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="button-group">
        <button
          type="button"
          className="secondary small"
          onClick={() => setSearchParams({})}
        >
          Reset Filters
        </button>

        <button
          type="button"
          className="danger small"
          disabled={doneCount === 0}
          onClick={clearDoneTasks}
        >
          Clear Completed ({doneCount})
        </button>

        <button
          type="button"
          className="secondary small"
          onClick={resetDemoTasks}
        >
          Restore Seed Tasks
        </button>
      </div>

      {visibleTasks.length === 0 ? (
        <div className="status-banner" style={{ marginTop: "14px" }}>
          No tasks match the current search and filter criteria.
        </div>
      ) : (
        <ul className="task-list">
          {visibleTasks.map((task) => (
            <li
              key={task.id}
              className={`task-item ${task.status === "Done" ? "done" : ""}`} > <div> <strong>{task.title}</strong> <p className="task-sub"> Track: {task.track} \vert{} Status: {task.status} </p> </div>  <div className="task-actions"> <button type="button" className="secondary small" onClick={() => toggleTask(task.id)} > {task.status === "Done" ? "Reopen" : "Complete"} </button>  <Link className="btn-link small" to="{`/board/${task.id}`}">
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

## How It Works

1. `BoardProvider` loads initial tasks lazily via `loadInitialTasks()` from `localStorage` (falling back to `SEED_TASKS` if missing or invalid) and persists `state.tasks` whenever it changes.
2. `TasksTabPage` reads `q`, `track`, and `status` from `useSearchParams()`, filters `tasks` across all three criteria, and writes non-default filter values back to the URL.
3. Bulk actions (`clearDoneTasks` and `resetDemoTasks`) dispatch `CLEAR_DONE` and `RESET_DEMO` through `boardReducer`, automatically updating both the UI and `localStorage`.

## Key Takeaways

- Always wrap `localStorage` reads and writes in `try/catch` and validate parsed data so corrupted or restricted storage never crashes the app.
- Keeping multi-facet filters (`q`, `track`, `status`) in URL query parameters preserves filtered views across refreshes and link shares.

## Technologies Used

- React 19
- React Router DOM
- Vite
- JavaScript (ES6+)
- CSS3

## Status

Completed - Day 146 (Capstone Part 2)