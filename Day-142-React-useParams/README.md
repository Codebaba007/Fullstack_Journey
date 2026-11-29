# Day 142 - React Router Dynamic URL Parameters (`useParams`)

## Overview

This project introduces **dynamic route segments** (`:projectId`) and the **`useParams`** hook in React Router so a single detail page (`/projects/:projectId`) can render individual project records based on the URL path. It also demonstrates safe fallback handling when a URL parameter does not match any existing project slug.

The application allows users to:

- Browse a list of projects on `/projects` and navigate dynamically to `/projects/:projectId` (`river-sentinel`, `dikaios-amanah`, `napafever-sim`, `prog-bd-lexer`).
- Extract the `projectId` route parameter inside `ProjectDetailPage` using `useParams()`.
- Render complete project details (`summary`, `status`, and `stack`) for valid slugs, or display a clean **Project Not Found** state with a return link when no record matches.

## Concepts Learned

- Defining dynamic URL segments with colon syntax (`path="/projects/:projectId"`)
- Reading route parameters with `const { projectId } = useParams()`
- Looking up matching records dynamically from a data array via `.find(...)`
- Handling unknown or invalid dynamic parameters gracefully without runtime errors

## Project Structure

```text
Day-142-React-useParams/
├── src/
│   ├── components/
│   │   └── Navbar.jsx
│   ├── data/
│   │   └── projectsData.js
│   ├── pages/
│   │   ├── ProjectDetailPage.jsx
│   │   └── ProjectsPage.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── public/
├── index.html
└── package.json
```

## Implementation

### 1. Projects Dataset

File: `src/data/projectsData.js`

```javascript
export const PROJECTS = [
  {
    slug: "river-sentinel",
    title: "River Sentinel",
    stack: "Python, Geospatial AI, SAM, Blockchain",
    summary:
      "Satellite-imagery and AI monitoring system focused on detecting illegal river land filling, assessing flood risks, and tracking channel shifts along the Buriganga River.",
    status: "Research & Architecture",
  },
  {
    slug: "dikaios-amanah",
    title: "Dikaios Amanah",
    stack: "React, Vite, Node.js, Express, Prisma, PostgreSQL",
    summary:
      "Musharakah-based SME micro-investment web platform MVP complete with end-to-end Playwright verification and structured project documentation.",
    status: "Academic MVP Complete",
  },
  {
    slug: "napafever-sim",
    title: "NapaFever Simulation",
    stack: "Python, Simulation & Modeling",
    summary:
      "Computational simulation modeling paracetamol-induced liver toxicity dynamics across dose scenarios for Simulation and Modeling Lab.",
    status: "Lab Simulation",
  },
  {
    slug: "prog-bd-lexer",
    title: "PROG-BD Lexer",
    stack: "C, Flex, Compiler Design",
    summary:
      "Custom Bengali-phonetic programming language specification featuring 25 mapped functions and a Flex lexical analyzer implemented in C.",
    status: "Completed Assignment",
  },
];
```

### 2. Navigation Bar

File: `src/components/Navbar.jsx`

```jsx
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link className="brand" to="/projects">
          React Router (Day 142)
        </Link>

        <nav className="nav-links" aria-label="Primary Navigation">
          <NavLink className="{({" end isActive to="/projects">
              isActive ? "nav-link active" : "nav-link"
            }
          >
            All Projects
          </NavLink>

          <NavLink className="{({" isActive to="/projects/river-sentinel">
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Featured Detail
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
```

### 3. Projects Index Page

File: `src/pages/ProjectsPage.jsx`

```jsx
import { Link } from "react-router-dom";
import { PROJECTS } from "../data/projectsData";

function ProjectsPage() {
  return (
    <>
      <h1>Dynamic Routes with useParams</h1>

      <div className="card">
        <h2>Select a Project</h2>
        <p>
          Each card links to <code>/projects/:projectId</code>. Click any
          project to read its URL parameter dynamically via{" "}
          <code>useParams()</code>.
        </p>

        <ul className="project-list">
          {PROJECTS.map((project) => (
            <li key={project.slug} className="project-item">
              <div>
                <strong>{project.title}</strong>
                <p className="project-meta">{project.stack}</p>
              </div>

              <Link className="btn-link" to="{`/projects/${project.slug}`}">
                Inspect
              </Link>
            </li>
          ))}
        </ul>

        <div className="button-group">
          <Link className="btn-link secondary" to="/projects/non-existent-slug">
            Test Missing Slug (/projects/non-existent-slug)
          </Link>
        </div>
      </div>
    </>
  );
}

export default ProjectsPage;
```

### 4. Dynamic Project Detail Page (`useParams`)

File: `src/pages/ProjectDetailPage.jsx`

```jsx
import { Link, useParams } from "react-router-dom";
import { PROJECTS } from "../data/projectsData";

function ProjectDetailPage() {
  const { projectId } = useParams();

  const project = PROJECTS.find((item) => item.slug === projectId);

  if (!project) {
    return (
      <>
        <h1>Project Not Found</h1>

        <div className="card">
          <div className="status-banner warning">
            <strong>No Match for Param:</strong> <code>{projectId}</code>
          </div>

          <p style={{ marginTop: "14px" }}>
            No project record matches the slug <strong>{projectId}</strong> in
            our catalog.
          </p>

          <div className="button-group">
            <Link className="btn-link" to="/projects">
              Back to All Projects
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <h1>{project.title}</h1>

      <div className="card">
        <h2>Project Details</h2>
        <p>{project.summary}</p>

        <div className="stats-grid">
          <div className="stat-box">
            <span className="stat-label">URL Param</span>
            <span className="stat-value">{projectId}</span>
          </div>

          <div className="stat-box">
            <span className="stat-label">Status</span>
            <span className="stat-value">{project.status}</span>
          </div>

          <div className="stat-box">
            <span className="stat-label">Route Pattern</span>
            <span className="stat-value">:projectId</span>
          </div>
        </div>

        <div className="status-banner">
          <strong>Tech Stack:</strong> {project.stack}
        </div>

        <div className="button-group">
          <Link className="btn-link secondary" to="/projects">
            Back to All Projects
          </Link>
        </div>
      </div>
    </>
  );
}

export default ProjectDetailPage;
```

### 5. Route Configuration

File: `src/App.jsx`

```jsx
import { Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import ProjectsPage from "./pages/ProjectsPage";
import ProjectDetailPage from "./pages/ProjectDetailPage";

function App() {
  return (
    <>
      <Navbar/>

      <main className="container">
        <Routes>
          <Route path="/projects" element={<ProjectsPage/>} />
          <Route path="/projects/:projectId" element={<ProjectDetailPage/>} />
        </Routes>
      </main>
    </>
  );
}

export default App;
```

## How It Works

1. `App.jsx` defines `/projects` (`ProjectsPage`) and the dynamic route `/projects/:projectId` (`ProjectDetailPage`).
2. `ProjectsPage` renders links to `/projects/${project.slug}` for each project, plus a test link to `/projects/non-existent-slug`.
3. `ProjectDetailPage` calls `useParams()` to read `projectId` from the URL and searches `PROJECTS` for a matching `slug`.
4. If found, it renders the project's details; if not found, it renders a fallback card with a `<Link>` back to `/projects`.

## Key Takeaways

- Dynamic route segments (`:paramName`) let a single `<Route>` handle any number of item IDs or slugs.
- Always guard against unmatched URL parameters (`if (!project)`) before reading properties on the found item.

## Technologies Used

- React 19
- React Router DOM
- Vite
- JavaScript (ES6+)
- CSS3

## Status

Completed - Day 142