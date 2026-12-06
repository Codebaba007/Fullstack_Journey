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
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : SEED_TASKS;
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
        id: `${slugBase || "task"}-${Date.now()}`,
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

    // NEW: Update an existing task without changing its ID or status.
    case "UPDATE_TASK": {
      const { taskId, updates } = action.payload;
      const cleanTitle = updates.title?.trim();

      if (!taskId || !cleanTitle) return state;

      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === taskId
            ? {
                ...task,
                ...updates,
                title: cleanTitle,
                notes: (updates.notes ?? task.notes).trim(),
              }
            : task
        ),
      };
    }

    case "TOGGLE_TASK": {
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload
            ? {
                ...task,
                status: task.status === "Done" ? "Todo" : "Done",
              }
            : task
        ),
      };
    }

    case "DELETE_TASK": {
      return {
        ...state,
        tasks: state.tasks.filter(
          (task) => task.id !== action.payload
        ),
      };
    }

    case "CLEAR_DONE": {
      return {
        ...state,
        tasks: state.tasks.filter(
          (task) => task.status !== "Done"
        ),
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
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(state.tasks)
      );
    } catch {
      // Ignore storage quota or privacy mode errors.
    }
  }, [state.tasks]);

  const addTask = useCallback(({ title, track, notes }) => {
    dispatch({
      type: "ADD_TASK",
      payload: { title, track, notes },
    });
  }, []);

  // NEW: Context helper for editing tasks.
  const updateTask = useCallback((taskId, updates) => {
    dispatch({
      type: "UPDATE_TASK",
      payload: { taskId, updates },
    });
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
    <BoardContext.Provider
      value={{
        tasks: state.tasks,
        addTask,
        updateTask,
        toggleTask,
        deleteTask,
        clearDoneTasks,
        resetDemoTasks,
      }}
    >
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