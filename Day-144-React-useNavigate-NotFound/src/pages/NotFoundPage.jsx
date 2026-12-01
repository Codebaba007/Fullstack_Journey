// src/pages/NotFoundPage.jsx

import { useLocation, useNavigate } from "react-router-dom";

function NotFoundPage() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <>
      <h1>404 — Route Not Found</h1>

      <div className="card">
        <div className="status-banner warning">
          <strong>Unmatched Path:</strong> <code>{location.pathname}</code>
        </div>

        <p style={{ marginTop: "14px" }}>
          No route matched this address. Use the controls below to step back or
          return to the home page.
        </p>

        <div className="button-group">
          <button type="button" onClick={() => navigate("/")}>
            Return Home
          </button>
          <button
            type="button"
            className="secondary"
            onClick={() => navigate(-1)}
          >
            Go Back
          </button>
        </div>
      </div>
    </>
  );
}

export default NotFoundPage;