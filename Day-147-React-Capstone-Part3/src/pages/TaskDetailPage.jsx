import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useBoard } from "../context/BoardContext";

function TaskDetailPage() {
  const { taskId } = useParams();
  const { tasks, updateTask, toggleTask, deleteTask } = useBoard();
  const navigate = useNavigate();

  const task = tasks.find((item) => item.id === taskId);

  // Local form state.
  const [title, setTitle] = useState("");
  const [track, setTrack] = useState("Routing");
  const [notes, setNotes] = useState("");

  // Load the selected task's information into the form.
  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setTrack(task.track);
      setNotes(task.notes);
    }
  }, [task?.id, task?.title, task?.track, task?.notes]);

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim()) return;

    updateTask(task.id, {
      title,
      track,
      notes,
    });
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

      {/* NEW: Edit Task Form */}
      <div className="card">
        <h2>Edit Task</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="edit-task-title">Task Title</label>

            <input
              id="edit-task-title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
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