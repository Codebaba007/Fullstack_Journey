# Day 144 - React Router `useNavigate` & 404 Catch-All Routes (`path="*"`)

## Overview

This project completes the **React Router** module (Days 140–144) by implementing **programmatic navigation** with the **`useNavigate`** hook and handling unmatched URLs cleanly with a **`path="*"` 404 fallback route**. Instead of relying solely on declarative `<Link>` elements, event handlers and form submissions can redirect users imperatively, pass optional route state, step through browser history (`navigate(-1)`), and catch broken routes gracefully.

The application allows users to:

- Navigate programmatically from button clicks and form submissions using `useNavigate()`.
- Pass transient route data (`{ title, priority }`) during redirection (`navigate("/success", { state: ... })`) and read it via `useLocation().state`.
- Step backward in the browser history stack with `navigate(-1)`.
- Catch any unmatched URL path with `<Route path="*" element={<NotFoundPage />} />` and display recovery actions.

## Concepts Learned

- Triggering imperative route transitions inside handlers with `const navigate = useNavigate()`
- Passing and reading transient navigation state (`navigate("/success", { state })` + `useLocation().state`)
- Navigating backward through browser history with `navigate(-1)`
- Defining a catch-all 404 route (`<Route path="*" element={<NotFoundPage />} />`) at the end of `<Routes>`
- Inspecting the current unmatched pathname with `useLocation().pathname`

## Project Structure

```text
Day-144-React-useNavigate-NotFound/
├── src/
│   ├── components/
│   │   └── Navbar.jsx
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── NotFoundPage.jsx
│   │   ├── SubmitPage.jsx
│   │   └── SuccessPage.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── public/
├── index.html
└── package.json
```

## Implementation

### 1. Root Route Configuration & Catch-All 404 Route

File: `src/App.jsx`

```jsx
import { Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import SubmitPage from "./pages/SubmitPage";
import SuccessPage from "./pages/SuccessPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <>
      <Navbar/>

      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage/>} />
          <Route path="/submit" element={<SubmitPage/>} />
          <Route path="/success" element={<SuccessPage/>} />
          <Route path="*" element={<NotFoundPage/>} />
        </Routes>
      </main>
    </>
  );
}

export default App;
```

### 2. Primary Navigation Bar

File: `src/components/Navbar.jsx`

```jsx
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link className="brand" to="/">
          React Router (Day 144)
        </Link>

        <nav className="nav-links" aria-label="Primary Navigation">
          <NavLink className="{({" end isActive to="/">
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Home
          </NavLink>

          <NavLink className="{({" isActive to="/submit">
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Submit
          </NavLink>

          <NavLink className="{({" isActive to="/broken-page">
              isActive ? "nav-link active" : "nav-link"
            }
          >
            404 Test
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
```

### 3. Home Page (`useNavigate` Triggers)

File: `src/pages/HomePage.jsx`

```jsx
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
```

### 4. Form Submission & Redirect (`SubmitPage.jsx` & `SuccessPage.jsx`)

File: `src/pages/SubmitPage.jsx`

```jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SubmitPage() {
  const [noteTitle, setNoteTitle] = useState("");
  const [priority, setPriority] = useState("Normal");
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    const cleanTitle = noteTitle.trim();
    if (!cleanTitle) return;

    navigate("/success", {
      state: {
        title: cleanTitle,
        priority,
      },
    });
  }

  return (
    <>
      <h1>Submit Checkpoint</h1>

      <div className="card">
        <h2>Create & Redirect via useNavigate</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="checkpoint-title">Checkpoint Title</label>
            <input
              id="checkpoint-title"
              type="text"
              value={noteTitle}
              onChange={(event) => setNoteTitle(event.target.value)}
              placeholder="e.g. Finished React Router module..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="checkpoint-priority">Priority</label>
            <select
              id="checkpoint-priority"
              value={priority}
              onChange={(event) => setPriority(event.target.value)}
            >
              <option value="Normal">Normal</option>
              <option value="High">High</option>
            </select>
          </div>

          <div className="button-group">
            <button type="submit" className="success">
              Submit & Redirect
            </button>

            <button
              type="button"
              className="secondary"
              onClick={() => navigate(-1)}
            >
              Go Back (navigate(-1))
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default SubmitPage;
```

File: `src/pages/SuccessPage.jsx`

```jsx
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
```

### 5. Catch-All 404 Page (`NotFoundPage.jsx`)

File: `src/pages/NotFoundPage.jsx`

```jsx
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
```

## How It Works

1. `App.jsx` registers `/`, `/submit`, `/success`, and places `<Route path="*" element={<NotFoundPage />} />` last so any unmatched URL renders `NotFoundPage`.
2. `HomePage` uses `useNavigate()` to navigate imperatively to `/submit` or `/does-not-exist`.
3. `SubmitPage` validates form input and calls `navigate("/success", { state: { title, priority } })`, passing data directly into the route transition without polluting the URL bar.
4. `SuccessPage` reads `location.state` via `useLocation()` with safe fallbacks in case the user visits `/success` directly.

## Key Takeaways

- Use **`<Link>` / `<NavLink>`** for standard clickable links and **`useNavigate()`** when navigation occurs after logic, validation, or form submission.
- Always provide fallback values (`location.state?.title || "Sample Checkpoint"`) when reading `location.state`, since direct URL visits or page refreshes may have `null` state.
- Place `<Route path="*" element={<NotFoundPage />} />` at the bottom of `<Routes>` so legitimate routes match first.

## Technologies Used

- React 19
- React Router DOM
- Vite
- JavaScript (ES6+)
- CSS3

## Status

Completed - Day 144