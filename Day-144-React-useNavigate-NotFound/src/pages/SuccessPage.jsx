// src/pages/SuccessPage.jsx

import { useLocation, useNavigate } from "react-router-dom";

function SuccessPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const title = location.state?.title || "Sample Checkpoint";
  const priority = location.state?.priority || "Normal";

  return (
    <>
      <h1>Submission Confirmed</h1>

      <div className="card">
        <h2>Redirected via useNavigate</h2>
        <p>
          You arrived at <code>/success</code> through programmatic navigation.
        </p>

        <div className="stats-grid">
          <div className="stat-box">
            <span className="stat-label">Route</span>
            <span className="stat-value">/success</span>
          </div>

          <div className="stat-box">
            <span className="stat-label">Priority</span>
            <span className="stat-value">{priority}</span>
          </div>

          <div className="stat-box">
            <span className="stat-label">Status</span>
            <span className="stat-value">Saved</span>
          </div>
        </div>

        <div className="status-banner">
          <strong>Submitted Title:</strong> {title}
        </div>

        <div className="button-group">
          <button type="button" onClick={() => navigate("/submit")}>
            Submit Another
          </button>
          <button
            type="button"
            className="secondary"
            onClick={() => navigate("/")}
          >
            Back to Home
          </button>
        </div>
      </div>
    </>
  );
}

export default SuccessPage;