// src/context/BoardContext.jsx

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
    <BoardContext.Provider
      value={{
        tasks: state.tasks,
        addTask,
        toggleTask,
        deleteTask,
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