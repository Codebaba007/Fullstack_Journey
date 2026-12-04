// src/pages/NotFoundPage.jsx

import { useLocation, useNavigate } from "react-router-dom";

function NotFoundPage() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <>
      <h1>404 — Page Not Found</h1>

      <div className="card">
        <div className="status-banner warning">
          <strong>Unmatched Route:</strong> <code>{location.pathname}</code>
        </div>

        <div className="button-group">
          <button type="button" onClick={() => navigate("/")}>
            Go Home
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