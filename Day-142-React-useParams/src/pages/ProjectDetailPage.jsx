// src/pages/ProjectDetailPage.jsx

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
            <Link to="/projects" className="btn-link">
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
          <Link to="/projects" className="btn-link secondary">
            Back to All Projects
          </Link>
        </div>
      </div>
    </>
  );
}

export default ProjectDetailPage;