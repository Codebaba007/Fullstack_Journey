// src/pages/HomePage.jsx

import { Link } from "react-router-dom";
import BoardStatsCard from "../components/BoardStatsCard";
import { useBoard } from "../context/BoardContext";

function HomePage() {
  const { tasks } = useBoard();
  const doneCount = tasks.filter((item) => item.status === "Done").length;

  return (
    <>
      <h1>React Capstone — Part 2</h1>

      <div className="card">
        <h2>Persistence, Multi-Filter Search & Bulk Actions</h2>
        <p>
          Part 2 persists tasks automatically to <code>localStorage</code>,
          syncs <code>track</code>, <code>status</code>, and <code>q</code>{" "}
          filters with <code>useSearchParams</code>, and adds bulk cleanup/reset
          actions.
        </p>

        <BoardStatsCard
          totalCount={tasks.length}
          doneCount={doneCount}
          openCount={tasks.length - doneCount}
        />

        <div className="button-group">
          <Link to="/board" className="btn-link">
            Open Task Board
          </Link>
          <Link to="/board/new" className="btn-link secondary">
            Create New Task
          </Link>
        </div>
      </div>
    </>
  );
}

export default HomePage;