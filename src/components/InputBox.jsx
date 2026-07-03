import React from "react";

function InputBox({ input, setInput }) {
  return (
    <div className="input-container" id="input">

      <h2>📝 Program Input</h2>

      <p className="input-info">
        Enter one value per line. Each line will be returned by <code>prompt()</code>.
      </p>

      <textarea
        rows="6"
        placeholder={`Example:
10
20
Hello World`}
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

    </div>
  );
}

export default InputBox;