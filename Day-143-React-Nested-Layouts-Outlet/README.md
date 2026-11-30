# Day 143 - React Router Nested Layouts & `<Outlet>` Composition

## Overview

This project introduces **nested routes** and React Router's **`<Outlet>`** component to compose reusable layout shells across multi-tab sections. Instead of duplicating headers and sub-navigation bars inside every sub-page, `WorkspaceLayout` renders the shared workspace shell once and injects child views (`OverviewTab` at `/workspace` and `SettingsTab` at `/workspace/settings`) dynamically through `<Outlet />`.

The application allows users to:

- Navigate between the landing route (`/`) and the nested workspace section (`/workspace`).
- Keep the `WorkspaceLayout` header and sub-navigation bar (`Overview` and `Settings`) mounted while `<Outlet />` swaps active child views.
- Render `OverviewTab` by default on `/workspace` using an `index` route, and switch to `SettingsTab` at `/workspace/settings` via a relative child route.

## Concepts Learned

- Nesting child `<Route>` definitions inside a parent layout `<Route path="/workspace" element={<WorkspaceLayout />}>`
- Rendering active child route elements inside a shared shell with `<Outlet />`
- Defining default child views using `<Route index element={<OverviewTab />} />`
- Using relative child paths (`path="settings"`) without leading slashes so routes resolve cleanly beneath their parent path
- Highlighting nested sub-tabs accurately with `<NavLink end to="/workspace">`

## Project Structure

```text
Day-143-React-Nested-Layouts-Outlet/
├── src/
│   ├── components/
│   │   └── Navbar.jsx
│   ├── layouts/
│   │   └── WorkspaceLayout.jsx
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── OverviewTab.jsx
│   │   └── SettingsTab.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── public/
├── index.html
└── package.json
```

## Implementation

### 1. Root Route Configuration (`Nested Routes`)

File: `src/App.jsx`

```jsx
import { Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import WorkspaceLayout from "./layouts/WorkspaceLayout";
import HomePage from "./pages/HomePage";
import OverviewTab from "./pages/OverviewTab";
import SettingsTab from "./pages/SettingsTab";

function App() {
  return (
    <>
      <Navbar/>

      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage/>} />

          <Route path="/workspace" element={<WorkspaceLayout/>}>
            <Route index element={<OverviewTab/>} />
            <Route path="settings" element={<SettingsTab/>} />
          </Route>
        </Routes>
      </main>
    </>
  );
}

export default App;
```

### 2. Shared Workspace Layout with `<Outlet />`

File: `src/layouts/WorkspaceLayout.jsx`

```jsx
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
          <NavLink className="{({" end isActive to="/workspace">
              isActive ? "sub-link active" : "sub-link"
            }
          >
            Overview
          </NavLink>

          <NavLink className="{({" isActive to="/workspace/settings">
              isActive ? "sub-link active" : "sub-link"
            }
          >
            Settings
          </NavLink>
        </nav>

        <Outlet/>
      </div>
    </>
  );
}

export default WorkspaceLayout;
```

### 3. Primary Navigation Bar

File: `src/components/Navbar.jsx`

```jsx
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link className="brand" to="/">
          React Router (Day 143)
        </Link>

        <nav className="nav-links" aria-label="Primary Navigation">
          <NavLink className="{({" end isActive to="/">
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Home
          </NavLink>

          <NavLink className="{({" isActive to="/workspace">
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Workspace
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
```

### 4. Home Page & Nested Tab Views

File: `src/pages/HomePage.jsx`

```jsx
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
          <Link className="btn-link" to="/workspace">
            Open Workspace
          </Link>
        </div>
      </div>
    </>
  );
}

export default HomePage;
```

File: `src/pages/OverviewTab.jsx`

```jsx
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
```

File: `src/pages/SettingsTab.jsx`

```jsx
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
```

## How It Works

1. `App.jsx` nests `<Route index element={<OverviewTab />} />` and `<Route path="settings" element={<SettingsTab />} />` inside `<Route path="/workspace" element={<WorkspaceLayout />}>`.
2. When visiting `/workspace`, `WorkspaceLayout` mounts its shared shell and `<Outlet />` renders `OverviewTab` by default.
3. Clicking **Settings** updates the URL to `/workspace/settings` and swaps `<Outlet />` to `SettingsTab` without unmounting `WorkspaceLayout` or `Navbar`.

## Key Takeaways

- Use **`<Outlet />`** inside layout components as a placeholder slot where nested child routes render.
- Use `<Route index element={...} />` to define the default child view when visiting the parent path directly.
- Omit leading slashes on nested child `path` props (`path="settings"`) so React Router resolves them relative to the parent route.

## Technologies Used

- React 19
- React Router DOM
- Vite
- JavaScript (ES6+)
- CSS3

## Status

Completed - Day 143