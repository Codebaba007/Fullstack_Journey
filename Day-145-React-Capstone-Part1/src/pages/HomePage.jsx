// src/pages/HomePage.jsx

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