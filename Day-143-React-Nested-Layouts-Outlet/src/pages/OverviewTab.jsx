

function OverviewTab() {
  return (
    <div>
      <h3>Workspace Overview</h3>
      <p>
        You are viewing the default <code>index</code> route inside{" "}
        <code>WorkspaceLayout</code> at path <code>/workspace</code>.
      </p>

      <div className="stats-grid">
        <div className="stat-box">
          <span className="stat-label">Active Tabs</span>
          <span className="stat-value">2</span>
        </div>

        <div className="stat-box">
          <span className="stat-label">Layout Slot</span>
          <span className="stat-value">&lt;Outlet /&gt;</span>
        </div>

        <div className="stat-box">
          <span className="stat-label">Duplication</span>
          <span className="stat-value">None</span>
        </div>
      </div>

      <div className="status-banner">
        <strong>Tip:</strong> Switch to the <strong>Settings</strong> tab above
        and notice the Workspace Shell header stays intact.
      </div>
    </div>
  );
}

export default OverviewTab;