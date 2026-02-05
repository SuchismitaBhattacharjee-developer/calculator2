import React, { useState } from 'react'
import './index.css'

const App = () => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput("");
    setResult("");
  };

  const handleDelete = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  const handleCalculate = () => {
    try {
      let operator;
      if (input.includes("+")) operator = "+";
      else if (input.includes("-")) operator = "-";
      else if (input.includes("*")) operator = "*";
      else if (input.includes("/")) operator = "/";
      else if (input.includes("%")) operator = "%";
      else return;

      const values = input.split(operator);
      const num1 = parseFloat(values[0]);
      const num2 = parseFloat(values[1]);

      let result;

      switch (operator) {
        case "+":
          result = num1 + num2;
          break;
        case "-":
          result = num1 - num2;
          break;
        case "*":
          result = num1 * num2;
          break;
        case "/":
          result = num2 !== 0 ? num1 / num2 : "Error";
          break;
        case "%":
          result = num1 % num2;
          break;
        default:
          return;
      }

      setInput(result.toString());
    } catch {
      setInput("Error");
    }
  };


  return (
    <div className="wrapper">
      <div className="neon-calculator">
        <div className="screen">
          <div className="input-view">{input || "0"}</div>
          <div className="result-view">{result}</div>
        </div>

        <div className="keypad">
          <button className="btn-func" onClick={handleClear}>AC</button>
          <button className="btn-func" onClick={handleDelete}>C</button>
          <button className="btn-func" onClick={() => handleClick("%")}>%</button>
          <button className="btn-op" onClick={() => handleClick("/")}>÷</button>

          <button onClick={() => handleClick("7")}>7</button>
          <button onClick={() => handleClick("8")}>8</button>
          <button onClick={() => handleClick("9")}>9</button>
          <button className="btn-op" onClick={() => handleClick("*")}>×</button>

          <button onClick={() => handleClick("4")}>4</button>
          <button onClick={() => handleClick("5")}>5</button>
          <button onClick={() => handleClick("6")}>6</button>
          <button className="btn-op" onClick={() => handleClick("-")}>-</button>

          <button onClick={() => handleClick("1")}>1</button>
          <button onClick={() => handleClick("2")}>2</button>
          <button onClick={() => handleClick("3")}>3</button>
          <button className="btn-op" onClick={() => handleClick("+")}>+</button>

          <button onClick={() => handleClick("0")}>0</button>
          <button onClick={() => handleClick(".")}>.</button>
          <button className="btn-equal" onClick={handleCalculate}>=</button>
        </div>
      </div>
    </div>
  )
}

export default App