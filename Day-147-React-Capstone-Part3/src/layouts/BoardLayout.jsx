// src/layouts/BoardLayout.jsx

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
        <h2>Board Overview (Persisted in localStorage)</h2>
        <BoardStatsCard
          totalCount={metrics.totalCount}
          doneCount={metrics.doneCount}
          openCount={metrics.openCount}
        />

        <nav className="sub-nav" aria-label="Board Sub-Navigation">
          <NavLink
            to="/board"
            end
            className={({ isActive }) =>
              isActive ? "sub-link active" : "sub-link"
            }
          >
            Task List
          </NavLink>

          <NavLink
            to="/board/new"
            className={({ isActive }) =>
              isActive ? "sub-link active" : "sub-link"
            }
          >
            New Task
          </NavLink>
        </nav>

        <Outlet />
      </div>
    </>
  );
}

export default BoardLayout;