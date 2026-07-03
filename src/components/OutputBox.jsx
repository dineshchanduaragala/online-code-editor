import React from "react";

function OutputBox({ output }) {

  const copyOutput = async () => {

    if (!output) {
      alert("No output to copy!");
      return;
    }

    try {
      await navigator.clipboard.writeText(output);
      alert("Output copied successfully!");
    } catch (error) {
      alert("Failed to copy output.");
    }

  };

  const clearOutput = () => {

    const outputElement = document.querySelector(".output-box");

    if (outputElement) {
      outputElement.textContent = "Run your code to see the output here...";
    }

  };

  return (

    <div className="output-container" id="output">

      <div className="output-header">

        <h2>📤 Program Output</h2>

        <div className="output-buttons">

          <button
            className="copy-btn"
            onClick={copyOutput}
          >
            📋 Copy
          </button>

          <button
            className="clear-btn"
            onClick={clearOutput}
          >
            🗑 Clear
          </button>

        </div>

      </div>

      <pre className="output-box">
        {output || "Run your JavaScript code to see the output here..."}
      </pre>

    </div>

  );

}

export default OutputBox;