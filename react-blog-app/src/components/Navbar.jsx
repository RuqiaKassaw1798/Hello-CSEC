import { NavLink } from "react-router";

function Navbar({ theme, toggleTheme }) {
  return (
    <nav className="navbar">
      <NavLink to="/" className="logo">
        The Commonplace
      </NavLink>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/new">Write</NavLink>
        <NavLink to="/about">About</NavLink>

        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          {theme === "dark" ? "☀ Light" : "☾ Dark"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
