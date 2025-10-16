import React, { useState, useRef } from "react";

function App() {
  const [input, setInput] = useState("");
  const inputRef = useRef(null);

  const handleClick = (value) => {
    const lastChar = input[input.length - 1];

    // Replace last operator if a new operator is pressed
    if (["+", "-", "*", "/"].includes(lastChar) && ["+", "-", "*", "/"].includes(value)) {
      setInput(input.slice(0, -1) + value);
    } 
    // If input is "0" and number pressed, replace 0
    else if (input === "0" && /[0-9]/.test(value)) {
      setInput(value);
    } 
    // Otherwise append value
    else {
      setInput(input + value);
    }

    setTimeout(() => inputRef.current.focus(), 0);
  };

  const handleClear = () => {
    setInput("");
    inputRef.current.focus();
  };

  const handleBackspace = () => {
    setInput(input.slice(0, -1));
    inputRef.current.focus();
  };

  const handleEqual = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
    inputRef.current.focus();
  };

  return (
    <div className="calculator">
      <input
        type="text"
        value={input}
        ref={inputRef}
        onChange={(e) => setInput(e.target.value)}
      />
      <div className="buttons">
        {[
          "7", "8", "9", "/", 
          "4", "5", "6", "*", 
          "1", "2", "3", "-", 
          "0", ".", "+", "="
        ].map((btn) => (
          <button
            key={btn}
            onClick={() =>
              btn === "=" 
                ? handleEqual() 
                : handleClick(btn)
            }
          >
            {btn}
          </button>
        ))}
        <button onClick={handleClear}>C</button>
        <button onClick={handleBackspace}>←</button>
      </div>
    </div>
  );
}

export default App;
