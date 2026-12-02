// src/pages/TasksTabPage.jsx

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

                <Link
                  to={`/board/${task.id}`}
                  className="btn-link small"
                >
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