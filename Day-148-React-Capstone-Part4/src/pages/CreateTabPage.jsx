
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBoard } from "../context/BoardContext";

function CreateTabPage() {
  const { tasks, addTask } = useBoard();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [track, setTrack] = useState("Routing");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const cleanTitle = title.trim();

    if (!cleanTitle) {
      setError("Task title cannot be empty.");
      return;
    }

    const duplicate = tasks.some(
      (task) => task.title.toLowerCase() === cleanTitle.toLowerCase()
    );

    if (duplicate) {
      setError("A task with this title already exists.");
      return;
    }

    addTask({
      title: cleanTitle,
      track,
      notes,
    });

    navigate("/board");
  }

  return (
    <div>
      <h3>Create Sprint Task</h3>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="new-task-title">Task Title</label>
          <input
            id="new-task-title"
            type="text"
            value={title}
            maxLength={80}
            onChange={(event) => {
              setTitle(event.target.value);
              setError("");
            }}
            placeholder="e.g. Build a REST API"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="new-task-track">Track</label>
          <select
            id="new-task-track"
            value={track}
            onChange={(event) => setTrack(event.target.value)}
          >
            <option value="Routing">Routing</option>
            <option value="Performance">Performance</option>
            <option value="State">State</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="new-task-notes">Notes</label>
          <textarea
            id="new-task-notes"
            rows="3"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Optional acceptance notes..."
          />
        </div>

        {error && (
          <div className="status-banner warning" role="alert">
            {error}
          </div>
        )}

        <div className="button-group">
          <button type="submit" className="success">
            Create Task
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
  );
}

export default CreateTabPage;
