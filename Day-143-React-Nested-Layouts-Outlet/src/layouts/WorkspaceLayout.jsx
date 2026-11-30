// src/layouts/WorkspaceLayout.jsx

import { NavLink, Outlet } from "react-router-dom";

function WorkspaceLayout() {
  return (
    <>
      <h1>Nested Workspace Layout</h1>

      <div className="card">
        <h2>Workspace Shell</h2>
        <p>
          This header and tab bar stay mounted while <code>&lt;Outlet /&gt;</code>{" "}
          swaps between nested child routes.
        </p>

        <nav className="sub-nav" aria-label="Workspace Sub-Navigation">
          <NavLink
            to="/workspace"
            end
            className={({ isActive }) =>
              isActive ? "sub-link active" : "sub-link"
            }
          >
            Overview
          </NavLink>

          <NavLink
            to="/workspace/settings"
            className={({ isActive }) =>
              isActive ? "sub-link active" : "sub-link"
            }
          >
            Settings
          </NavLink>
        </nav>

        <Outlet />
      </div>
    </>
  );
}

export default WorkspaceLayout;