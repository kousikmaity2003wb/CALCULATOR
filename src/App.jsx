import { useState } from "react";

function App() {
  const [inputValue, setInputValue] = useState("");

  function onClickHandler(e) {
    setInputValue(inputValue + e.target.innerText);
  }

  function equalHandler() {
    let expression = inputValue
      .replaceAll("x", "*")
      .replaceAll("÷", "/");

    let num1 = "";
    let num2 = "";
    let operator = "";

    for (let i = 0; i < expression.length; i++) {
      if (
        expression[i] === "+" ||
        expression[i] === "-" ||
        expression[i] === "*" ||
        expression[i] === "/"
      ) {
        operator = expression[i];
        num1 = expression.slice(0, i);
        num2 = expression.slice(i + 1);
        break;
      }
    }

    num1 = Number(num1);
    num2 = Number(num2);

    let result;

    if (operator === "+") {
      result = num1 + num2;
    } else if (operator === "-") {
      result = num1 - num2;
    } else if (operator === "*") {
      result = num1 * num2;
    } else if (operator === "/") {
      if (num2 === 0) {
        setInputValue("Error");
        return;
      }

      result = num1 / num2;
    } else {
      return;
    }

    setInputValue(result);
  }

  return (
    <>
      <div>
        <h2 className="text-center text-red-500 font-bold text-3xl">
          Calculator
        </h2>

        <div className="mx-auto max-w-lg border-2 border-black p-4 rounded-md">
          <input
            className="w-full p-4 bg-black text-white rounded-md"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />

          <div className="grid grid-cols-4 gap-2 mt-2">

            <button
              onClick={onClickHandler}
              className="p-2 rounded-sm text-lg bg-white border border-black"
            >
              7
            </button>

            <button
              onClick={onClickHandler}
              className="p-2 rounded-sm text-lg bg-white border border-black"
            >
              8
            </button>

            <button
              onClick={onClickHandler}
              className="p-2 rounded-sm text-lg bg-white border border-black"
            >
              9
            </button>

            <button
              onClick={onClickHandler}
              className="p-2 rounded-sm text-lg bg-white border border-black"
            >
              ÷
            </button>

            <button
              onClick={onClickHandler}
              className="p-2 rounded-sm text-lg bg-white border border-black"
            >
              4
            </button>

            <button
              onClick={onClickHandler}
              className="p-2 rounded-sm text-lg bg-white border border-black"
            >
              5
            </button>

            <button
              onClick={onClickHandler}
              className="p-2 rounded-sm text-lg bg-white border border-black"
            >
              6
            </button>

            <button
              onClick={onClickHandler}
              className="p-2 rounded-sm text-lg bg-white border border-black"
            >
              x
            </button>

            <button
              onClick={onClickHandler}
              className="p-2 rounded-sm text-lg bg-white border border-black"
            >
              1
            </button>

            <button
              onClick={onClickHandler}
              className="p-2 rounded-sm text-lg bg-white border border-black"
            >
              2
            </button>

            <button
              onClick={onClickHandler}
              className="p-2 rounded-sm text-lg bg-white border border-black"
            >
              3
            </button>

            <button
              onClick={onClickHandler}
              className="p-2 rounded-sm text-lg bg-white border border-black"
            >
              -
            </button>

            <button
              onClick={onClickHandler}
              className="p-2 rounded-sm text-lg bg-white border border-black"
            >
              0
            </button>

            <button
              onClick={onClickHandler}
              className="p-2 rounded-sm text-lg bg-white border border-black"
            >
              .
            </button>

            <button
              onClick={onClickHandler}
              className="p-2 rounded-sm text-lg bg-white border border-black"
            >
              +
            </button>

            <button
              onClick={equalHandler}
              className="p-2 rounded-sm text-lg bg-white border border-black"
            >
              =
            </button>

          </div>
        </div>
      </div>
    </>
  );
}

export default App;

