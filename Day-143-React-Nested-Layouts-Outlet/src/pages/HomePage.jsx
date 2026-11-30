// src/pages/HomePage.jsx

import { Link } from "react-router-dom";

function HomePage() {
  return (
    <>
      <h1>Nested Layouts & Outlet</h1>

      <div className="card">
        <h2>Composable Route Shells</h2>
        <p>
          Nested routes let a parent layout render shared chrome (headers,
          sidebars, or sub-tabs) and inject child routes through{" "}
          <code>&lt;Outlet /&gt;</code>.
        </p>

        <div className="stats-grid">
          <div className="stat-box">
            <span className="stat-label">Parent Route</span>
            <span className="stat-value">/workspace</span>
          </div>

          <div className="stat-box">
            <span className="stat-label">Index Route</span>
            <span className="stat-value">Overview</span>
          </div>

          <div className="stat-box">
            <span className="stat-label">Child Route</span>
            <span className="stat-value">Settings</span>
          </div>
        </div>

        <div className="button-group">
          <Link to="/workspace" className="btn-link">
            Open Workspace
          </Link>
        </div>
      </div>
    </>
  );
}

export default HomePage;