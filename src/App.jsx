import React, { useState } from "react";

import Navbar from "./components/Navbar";
import LanguageSelector from "./components/LanguageSelector";
import CodeEditor from "./components/CodeEditor";
import InputBox from "./components/InputBox";
import OutputBox from "./components/OutputBox";
import Footer from "./components/Footer";

import "./App.css";

function App() {

  const [language] = useState("javascript");

  const [code, setCode] = useState(`// Write your JavaScript code here

console.log("Welcome to Online JavaScript Compiler");
`);

  const [input, setInput] = useState("");

  const [output, setOutput] = useState("");

  const [loading, setLoading] = useState(false);

  const runCode = () => {

    setLoading(true);
    setOutput("");

    let outputText = "";

    // Save original functions
    const originalLog = console.log;
    const originalPrompt = window.prompt;
    const originalAlert = window.alert;

    try {

      // Read input line by line
      const inputs = input.split("\n");
      let index = 0;

      // Capture console.log()
      console.log = (...args) => {
        outputText += args.join(" ") + "\n";
      };

      // Capture alert()
      window.alert = (...args) => {
        outputText += args.join(" ") + "\n";
      };

      // Override prompt()
      window.prompt = () => {
        return index < inputs.length ? inputs[index++] : "";
      };

      // Execute user code
      const execute = new Function(code);
      execute();

      // Display output
      setOutput(outputText || "Program executed successfully.");

    } catch (err) {

      setOutput(err.toString());

    } finally {

      // Restore original functions
      console.log = originalLog;
      window.prompt = originalPrompt;
      window.alert = originalAlert;

      setLoading(false);

    }

  };

  return (

    <div className="app">

      <Navbar />

      <div className="container">

        <h1>Online JavaScript Compiler</h1>

        <LanguageSelector
          language={language}
          setLanguage={() => {}}
        />

        <CodeEditor
          code={code}
          setCode={setCode}
          language="javascript"
        />

        <InputBox
          input={input}
          setInput={setInput}
        />

        <button
          className="run-btn"
          onClick={runCode}
          disabled={loading}
        >
          {loading ? "Running..." : "Run Code"}
        </button>

        <OutputBox
          output={output}
        />

      </div>

      <Footer />

    </div>

  );

}

export default App;