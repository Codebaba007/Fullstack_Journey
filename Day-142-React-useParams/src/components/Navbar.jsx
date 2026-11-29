// src/components/Navbar.jsx

import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/projects" className="brand">
          React Router (Day 142)
        </Link>

        <nav className="nav-links" aria-label="Primary Navigation">
          <NavLink
            to="/projects"
            end
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            All Projects
          </NavLink>

          <NavLink
            to="/projects/river-sentinel"
            className={({ isActive }) =>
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