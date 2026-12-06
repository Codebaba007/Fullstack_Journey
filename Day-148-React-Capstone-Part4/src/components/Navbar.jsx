// src/components/Navbar.jsx

import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          Capstone Hub (Day 146)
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
            to="/board"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Board
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;