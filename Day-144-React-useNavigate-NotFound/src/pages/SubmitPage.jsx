// src/pages/SubmitPage.jsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SubmitPage() {
  const [noteTitle, setNoteTitle] = useState("");
  const [priority, setPriority] = useState("Normal");
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    const cleanTitle = noteTitle.trim();
    if (!cleanTitle) return;

    navigate("/success", {
      state: {
        title: cleanTitle,
        priority,
      },
    });
  }

  return (
    <>
      <h1>Submit Checkpoint</h1>

      <div className="card">
        <h2>Create & Redirect via useNavigate</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="checkpoint-title">Checkpoint Title</label>
            <input
              id="checkpoint-title"
              type="text"
              value={noteTitle}
              onChange={(event) => setNoteTitle(event.target.value)}
              placeholder="e.g. Finished React Router module..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="checkpoint-priority">Priority</label>
            <select
              id="checkpoint-priority"
              value={priority}
              onChange={(event) => setPriority(event.target.value)}
            >
              <option value="Normal">Normal</option>
              <option value="High">High</option>
            </select>
          </div>

          <div className="button-group">
            <button type="submit" className="success">
              Submit & Redirect
            </button>

            <button
              type="button"
              className="secondary"
              onClick={() => navigate(-1)}
            >
              Go Back (navigate(-1))
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default SubmitPage;