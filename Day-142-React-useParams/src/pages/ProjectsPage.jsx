// src/pages/ProjectsPage.jsx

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

              <Link
                to={`/projects/${project.slug}`}
                className="btn-link"
              >
                Inspect
              </Link>
            </li>
          ))}
        </ul>

        <div className="button-group">
          <Link to="/projects/non-existent-slug" className="btn-link secondary">
            Test Missing Slug (/projects/non-existent-slug)
          </Link>
        </div>
      </div>
    </>
  );
}

export default ProjectsPage;