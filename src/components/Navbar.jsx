import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from "./ThemeContext";

function Navbar() {
  const [open, setOpen] = useState(false);
  const { dark, setDark } = useContext(ThemeContext);

  return (
    <nav>
      <h2>
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>
          SkillHub
        </Link>
      </h2>
      <ul>
        <li>
          <Link to="/" style={{ color: "white", textDecoration: "none" }}>
            Home
          </Link>
        </li>
        <li onClick={() => setOpen(!open)} style={{ position: "relative" }}>
          Courses ▼
          {open && (
            <div className="dropdown">
              <Link to="/courses" style={{ color: "black", textDecoration: "none", display: "block" }}>
                <p>View All Courses</p>
              </Link>
              <p>React</p>
              <p>Java</p>
              <p>Node JS</p>
            </div>
          )}
        </li>
        <li>
          <Link to="/contact" style={{ color: "white", textDecoration: "none" }}>
            Contact
          </Link>
        </li>
      </ul>
      <button onClick={() => setDark(!dark)} className="theme-btn">
        {dark ? "☀️ Light" : "🌙 Dark"}
      </button>
    </nav>
  );
}

export default Navbar;
