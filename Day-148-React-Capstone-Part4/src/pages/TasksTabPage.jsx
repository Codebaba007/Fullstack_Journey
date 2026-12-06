
import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useBoard } from "../context/BoardContext";
import { STATUSES, TRACKS } from "../data/seedTasks";

function TasksTabPage() {
  const {
    tasks,
    toggleTask,
    deleteTask,
    clearDoneTasks,
    resetDemoTasks,
  } = useBoard();

  const [searchParams, setSearchParams] = useSearchParams();
  const [sortBy, setSortBy] = useState("title-asc");

  const activeTrack = searchParams.get("track") || "All";
  const activeStatus = searchParams.get("status") || "All";
  const searchQuery = searchParams.get("q") || "";

  function updateFilters(nextTrack, nextStatus, nextQuery) {
    const params = new URLSearchParams();

    if (nextTrack && nextTrack !== "All") {
      params.set("track", nextTrack);
    }

    if (nextStatus && nextStatus !== "All") {
      params.set("status", nextStatus);
    }

    if (nextQuery && nextQuery.trim() !== "") {
      params.set("q", nextQuery);
    }

    setSearchParams(params);
  }

  const visibleTasks = useMemo(() => {
    const filtered = tasks.filter((item) => {
      const matchesTrack =
        activeTrack === "All" || item.track === activeTrack;

      const matchesStatus =
        activeStatus === "All" || item.status === activeStatus;

      const query = searchQuery.trim().toLowerCase();

      const matchesQuery =
        item.title.toLowerCase().includes(query) ||
        (item.notes || "").toLowerCase().includes(query);

      return matchesTrack && matchesStatus && matchesQuery;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "title-asc") {
        return a.title.localeCompare(b.title);
      }

      if (sortBy === "title-desc") {
        return b.title.localeCompare(a.title);
      }

      if (sortBy === "status") {
        return a.status.localeCompare(b.status);
      }

      return 0;
    });
  }, [tasks, activeTrack, activeStatus, searchQuery, sortBy]);

  const doneCount = tasks.filter(
    (item) => item.status === "Done"
  ).length;

  function handleResetFilters() {
    setSearchParams({});
    setSortBy("title-asc");
  }

  return (
    <div>
      <h3>Tasks ({visibleTasks.length})</h3>

      <div className="form-group">
        <label htmlFor="task-search">Search Title or Notes (?q=)</label>

        <input
          id="task-search"
          type="text"
          value={searchQuery}
          onChange={(event) =>
            updateFilters(
              activeTrack,
              activeStatus,
              event.target.value
            )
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
            onChange={(event) =>
              updateFilters(
                event.target.value,
                activeStatus,
                searchQuery
              )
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
            onChange={(event) =>
              updateFilters(
                activeTrack,
                event.target.value,
                searchQuery
              )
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

      <div className="form-group">
        <label htmlFor="task-sort">Sort Tasks</label>

        <select
          id="task-sort"
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
        >
          <option value="title-asc">Title: A to Z</option>
          <option value="title-desc">Title: Z to A</option>
          <option value="status">Status</option>
        </select>
      </div>

      <div className="button-group">
        <button
          type="button"
          className="secondary small"
          onClick={handleResetFilters}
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

      {tasks.length === 0 ? (
        <div className="status-banner" style={{ marginTop: "14px" }}>
          <strong>Your board is empty.</strong>
          <p>Create a new task to get started.</p>
          <Link to="/board/new" className="btn-link small">
            Create Task
          </Link>
        </div>
      ) : visibleTasks.length === 0 ? (
        <div className="status-banner" style={{ marginTop: "14px" }}>
          <strong>No matching tasks found.</strong>
          <p>Try changing your search or filters.</p>

          <button
            type="button"
            className="secondary small"
            onClick={handleResetFilters}
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <ul className="task-list">
          {visibleTasks.map((task) => (
            <li
              key={task.id}
              className={`task-item ${
                task.status === "Done" ? "done" : ""
              }`}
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
