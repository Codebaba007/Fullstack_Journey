
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useBoard } from "../context/BoardContext";

function TaskDetailPage() {
  const { taskId } = useParams();
  const { tasks, updateTask, toggleTask, deleteTask } = useBoard();
  const navigate = useNavigate();

  const task = tasks.find((item) => item.id === taskId);

  const [title, setTitle] = useState("");
  const [track, setTrack] = useState("Routing");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setTrack(task.track);
      setNotes(task.notes);
      setError("");
      setSuccess("");
    }
  }, [task?.id, task?.title, task?.track, task?.notes]);

  function handleSubmit(event) {
    event.preventDefault();

    const cleanTitle = title.trim();

    if (!cleanTitle) {
      setError("Task title cannot be empty.");
      setSuccess("");
      return;
    }

    if (cleanTitle.length > 80) {
      setError("Task title cannot exceed 80 characters.");
      setSuccess("");
      return;
    }

    const duplicate = tasks.some(
      (item) =>
        item.id !== task.id &&
        item.title.toLowerCase() === cleanTitle.toLowerCase()
    );

    if (duplicate) {
      setError("Another task already uses this title.");
      setSuccess("");
      return;
    }

    updateTask(task.id, {
      title: cleanTitle,
      track,
      notes,
    });

    setError("");
    setSuccess("Task updated successfully.");
  }

  function handleDelete() {
    deleteTask(task.id);
    navigate("/board");
  }

  if (!task) {
    return (
      <>
        <h1>Task Not Found</h1>

        <div className="card">
          <div className="status-banner warning">
            <strong>Unknown Task ID:</strong> <code>{taskId}</code>
          </div>

          <div className="button-group">
            <button
              type="button"
              onClick={() => navigate("/board")}
            >
              Back to Board
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <h1>{task.title}</h1>

      <div className="card">
        <h2>Task Specification</h2>
        <p>{task.notes || "No notes available."}</p>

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

          <button
            type="button"
            className="danger"
            onClick={handleDelete}
          >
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

      <div className="card">
        <h2>Edit Task</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="edit-task-title">Task Title</label>
            <input
              id="edit-task-title"
              type="text"
              value={title}
              maxLength={80}
              onChange={(event) => {
                setTitle(event.target.value);
                setError("");
                setSuccess("");
              }}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="edit-task-track">Track</label>
            <select
              id="edit-task-track"
              value={track}
              onChange={(event) => setTrack(event.target.value)}
            >
              <option value="Routing">Routing</option>
              <option value="Performance">Performance</option>
              <option value="State">State</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="edit-task-notes">Notes</label>
            <textarea
              id="edit-task-notes"
              rows="4"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Update your task notes..."
            />
          </div>

          {error && (
            <div className="status-banner warning" role="alert">
              {error}
            </div>
          )}

          {success && (
            <div className="status-banner" role="status">
              {success}
            </div>
          )}

          <div className="button-group">
            <button type="submit" className="success">
              Save Changes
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
    </>
  );
}

export default TaskDetailPage;
