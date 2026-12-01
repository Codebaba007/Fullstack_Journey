// src/pages/HomePage.jsx

import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();

  return (
    <>
      <h1>useNavigate & 404 Catch-All</h1>

      <div className="card">
        <h2>Imperative Navigation & Fallback Routes</h2>
        <p>
          Use <code>useNavigate()</code> when a form submission, button click,
          or history step should transition routes programmatically, and define{" "}
          <code>path="*"</code> at the bottom of <code>&lt;Routes&gt;</code>{" "}
          for unmatched URLs.
        </p>

        <div className="stats-grid">
          <div className="stat-box">
            <span className="stat-label">Nav Hook</span>
            <span className="stat-value">useNavigate</span>
          </div>

          <div className="stat-box">
            <span className="stat-label">History Step</span>
            <span className="stat-value">navigate(-1)</span>
          </div>

          <div className="stat-box">
            <span className="stat-label">404 Route</span>
            <span className="stat-value">path="*"</span>
          </div>
        </div>

        <div className="button-group">
          <button
            type="button"
            className="success"
            onClick={() => navigate("/submit")}
          >
            Go to Submit Form
          </button>

          <button
            type="button"
            className="secondary"
            onClick={() => navigate("/does-not-exist")}
          >
            Trigger 404 Page
          </button>
        </div>
      </div>
    </>
  );
}

export default HomePage;