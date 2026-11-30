"use client";

import { useState } from "react";

type CalculatorResult = {
  a: number;
  b: number;
  operation: string;
  result: number;
};

const operators: Record<string, string> = {
  add: "+",
  subtract: "-",
  multiply: "*",
  divide: "/",
};

export default function CalculatorNextWebApiClient() {
  const [a, setA] = useState("10");
  const [b, setB] = useState("5");
  const [operation, setOperation] = useState("add");
  const [result, setResult] = useState<CalculatorResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const calculate = async (
    first = a,
    second = b,
    selectedOperation = operation,
  ) => {
    setError(null);
    const searchParams = new URLSearchParams({
      a: first,
      b: second,
      operation: selectedOperation,
    });

    try {
      const response = await fetch(
        `/api/lab5/calculator?${searchParams.toString()}`,
      );
      const data = (await response.json()) as
        | CalculatorResult
        | { error: string };
      if (!response.ok) {
        throw new Error(
          "error" in data ? data.error : `HTTP ${response.status}`,
        );
      }
      if ("error" in data) {
        throw new Error(data.error);
      }
      setResult(data);
    } catch (error) {
      console.error("Could not calculate:", error);
      setError(
        error instanceof Error ? error.message : "An unknown error occurred",
      );
    }
  };

  return (
    <div id="wd-next-api-calculator">
      <h4>Next.js API Calculator</h4>
      <div className="flex flex-wrap items-center gap-2">
        <input
          aria-label="First number"
          className="rounded border p-2"
          type="number"
          value={a}
          onChange={(event) => setA(event.target.value)}
        />
        <select
          aria-label="Operation"
          className="rounded border p-2"
          value={operation}
          onChange={(event) => {
            const nextOperation = event.target.value;
            setOperation(nextOperation);
            void calculate(a, b, nextOperation);
          }}
        >
          <option value="add">Add</option>
          <option value="subtract">Subtract</option>
          <option value="multiply">Multiply</option>
          <option value="divide">Divide</option>
        </select>
        <input
          aria-label="Second number"
          className="rounded border p-2"
          type="number"
          value={b}
          onChange={(event) => setB(event.target.value)}
        />
        <button
          className="rounded bg-blue-600 px-3 py-2 text-white"
          type="button"
          onClick={() => void calculate()}
        >
          Calculate
        </button>
      </div>
      {error && <p role="alert">{error}</p>}
      <input
        id="wd-calculator-result"
        aria-label="Calculator result"
        className="mt-2 rounded border p-2"
        readOnly
        value={
          result
            ? `${result.a} ${operators[result.operation]} ${result.b} = ${result.result}`
            : ""
        }
      />
    </div>
  );
}
