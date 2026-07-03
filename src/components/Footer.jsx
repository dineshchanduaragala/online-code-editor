import React from "react";

function Footer() {
  return (
    <footer className="footer">

      <h3>💻 JavaScript Online Compiler</h3>

      <p>
        Write, Run and Test JavaScript code instantly in your browser.
      </p>

      <div className="footer-links">

        <a href="#editor">Editor</a>

        <a href="#input">Input</a>

        <a href="#output">Output</a>

      </div>

      <p className="copyright">
        © 2026 JavaScript Online Compiler. Built with React & Monaco Editor.
      </p>

    </footer>
  );
}

export default Footer;