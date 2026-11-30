// src/components/Navbar.jsx

import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          React Router (Day 143)
        </Link>

        <nav className="nav-links" aria-label="Primary Navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/workspace"
            className={({ isActive }) =>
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