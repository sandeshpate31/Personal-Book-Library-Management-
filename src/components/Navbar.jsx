
import { NavLink } from "react-router-dom";
import "../css/navbar.css";

function Navbar({ totalBooks, readCount }) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <NavLink to="/" className="brand-logo">
          <span className="brand-icon">📚</span>
          <div>
            <span className="brand-title">BookVault</span>
            <span className="brand-subtitle">Personal Library</span>
          </div>
        </NavLink>

        <nav className="nav-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
          >
            Home
          </NavLink>
          <NavLink
            to="/catalog"
            className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
          >
            All Books
            <span className="nav-badge">{totalBooks}</span>
          </NavLink>
          <NavLink
            to="/add-book"
            className={({ isActive }) =>
              isActive ? "nav-item nav-cta active" : "nav-item nav-cta"
            }
          >
            + Add Book
          </NavLink>
        </nav>

        <div className="nav-progress-pill" title="Books Marked as Read">
          <span className="dot"></span>
          <span>
            Read: <strong>{readCount}</strong> / {totalBooks}
          </span>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
