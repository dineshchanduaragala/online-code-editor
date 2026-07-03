import React from "react";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        💻 JavaScript Compiler
      </div>

      <ul className="nav-links">
        <li>
          <a href="#editor">Editor</a>
        </li>

        <li>
          <a href="#input">Input</a>
        </li>

        <li>
          <a href="#output">Output</a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;