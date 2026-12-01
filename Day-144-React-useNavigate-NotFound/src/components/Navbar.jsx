import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          React Router (Day 144)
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
            to="/submit"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Submit
          </NavLink>

          <NavLink
            to="/broken-page"
            className={({ isActive }) =>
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