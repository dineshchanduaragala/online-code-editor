import React from "react";
import Editor from "@monaco-editor/react";

function CodeEditor({ code, setCode, language }) {
  return (
    <div className="editor-container" id="editor">
      <h2>💻 Code Editor</h2>

      <Editor
        height="500px"
        language={language}
        theme="vs-dark"
        value={code}
        defaultValue="// Start coding here..."
        onChange={(value) => setCode(value || "")}
        options={{
          fontSize: 16,
          fontFamily: "Consolas, monospace",
          minimap: {
            enabled: true,
          },
          automaticLayout: true,
          wordWrap: "on",
          scrollBeyondLastLine: false,
          lineNumbers: "on",
          roundedSelection: false,
          cursorStyle: "line",
          autoIndent: "full",
          formatOnPaste: true,
          formatOnType: true,
          tabSize: 2,
          insertSpaces: true,
          renderWhitespace: "selection",
          smoothScrolling: true,
          mouseWheelZoom: true,
          suggestOnTriggerCharacters: true,
          quickSuggestions: true,
          bracketPairColorization: {
            enabled: true,
          },
          guides: {
            bracketPairs: true,
            indentation: true,
          },
        }}
      />
    </div>
  );
}

export default CodeEditor;