// src/components/BoardStatsCard.jsx

import { memo } from "react";

function BoardStatsCard({ totalCount, doneCount, openCount }) {
  return (
    <div className="stats-grid">
      <div className="stat-box">
        <span className="stat-label">Total Tasks</span>
        <span className="stat-value">{totalCount}</span>
      </div>

      <div className="stat-box">
        <span className="stat-label">Completed</span>
        <span className="stat-value">{doneCount}</span>
      </div>

      <div className="stat-box">
        <span className="stat-label">Open</span>
        <span className="stat-value">{openCount}</span>
      </div>
    </div>
  );
}

export default memo(BoardStatsCard);