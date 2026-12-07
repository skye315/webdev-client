
"use client";

import { useState } from "react";

export default function CalculatorNextWebApiClient() {
  const [a, setA] = useState("10");
  const [b, setB] = useState("5");
  const [operation, setOperation] = useState("add");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const calculate = async () => {
    setError("");
    setResult("");

    try {
      const params = new URLSearchParams({
        a,
        b,
        operation,
      });

      const response = await fetch(
        `/api/lab5/calculator?${params.toString()}`
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.error);
        return;
      }

      setResult(`${data.a} ${operation === "add" ? "+" : operation === "subtract" ? "-" : operation === "multiply" ? "×" : "÷"} ${data.b} = ${data.result}`);
    } catch {
      setError("Something went wrong.");
    }
  };

  return (
    <div>
      <h3>Calculator (Next.js Web API)</h3>

      <div className="mb-3">
        <label>A: </label>
        <input
          type="number"
          value={a}
          onChange={(e) => setA(e.target.value)}
          className="rounded border p-2"
        />
      </div>

      <div className="mb-3">
        <label>B: </label>
        <input
          type="number"
          value={b}
          onChange={(e) => setB(e.target.value)}
          className="rounded border p-2"
        />
      </div>

      <div className="mb-3">
        <label>Operation: </label>
        <select
          value={operation}
          onChange={(e) => setOperation(e.target.value)}
          className="rounded border p-2"
        >
          <option value="add">Add</option>
          <option value="subtract">Subtract</option>
          <option value="multiply">Multiply</option>
          <option value="divide">Divide</option>
        </select>
      </div>

      <button
        onClick={calculate}
        className="rounded bg-blue-600 px-4 py-2 text-white"
      >
        Calculate
      </button>

      {result && (
        <input
          type="text"
          value={result}
          readOnly
          className="ml-3 rounded border p-2"
        />
      )}

      {error && <p className="text-red-600">{error}</p>}
    </div>
  );
}
