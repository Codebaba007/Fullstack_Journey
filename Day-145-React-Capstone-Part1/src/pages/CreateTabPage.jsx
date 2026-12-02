// src/pages/CreateTabPage.jsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBoard } from "../context/BoardContext";

function CreateTabPage() {
  const { addTask } = useBoard();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [track, setTrack] = useState("Routing");
  const [notes, setNotes] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim()) return;

    addTask({ title, track, notes });
    setTitle("");
    setNotes("");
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
            onChange={(event) => setTitle(event.target.value)}
            placeholder="e.g. Polish Capstone validation..."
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

        <div className="button-group">
          <button type="submit" className="success">
            Save & Return to Board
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