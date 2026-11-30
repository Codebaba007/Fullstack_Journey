// src/pages/SettingsTab.jsx

import { useState } from "react";

function SettingsTab() {
  const [workspaceName, setWorkspaceName] = useState("Full-Stack Lab");
  const [savedNotice, setSavedNotice] = useState("");

  function handleSave(event) {
    event.preventDefault();
    setSavedNotice(`Saved workspace title: "${workspaceName.trim() || "Untitled"}"`);
  }

  return (
    <div>
      <h3>Workspace Settings</h3>
      <p>
        This view renders inside <code>&lt;Outlet /&gt;</code> at{" "}
        <code>/workspace/settings</code>.
      </p>

      <form onSubmit={handleSave}>
        <div className="form-group">
          <label htmlFor="workspace-name">Workspace Name</label>
          <input
            id="workspace-name"
            type="text"
            value={workspaceName}
            onChange={(event) => setWorkspaceName(event.target.value)}
          />
        </div>

        <div className="button-group">
          <button type="submit" className="success">
            Save Preferences
          </button>
        </div>
      </form>

      {savedNotice && (
        <div className="status-banner" style={{ marginTop: "14px" }}>
          <strong>Updated:</strong> {savedNotice}
        </div>
      )}
    </div>
  );
}

export default SettingsTab;