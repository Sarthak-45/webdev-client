"use client";
import { useState } from "react";
export default function Calculator() {
  const [a, setA] = useState("10");
  const [b, setB] = useState("5");
  const [operation, setOperation] = useState("add");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const calculate = async () => {
    setError("");
    setResult("");
    const res = await fetch(
      `/api/lab5/calculator?a=${a}&b=${b}&operation=${operation}`,
    );
    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? "Error");
      return;
    }
    setResult(`${data.a} ${opSymbol(operation)} ${data.b} = ${data.result}`);
  };
  const opSymbol = (op: string) =>
    ({ add: "+", subtract: "-", multiply: "×", divide: "÷" })[op] ?? op;
  return (
    <div id="wd-calculator">
      <h4>Calculator (Next.js Web API)</h4>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <label className="text-sm">A:</label>
        <input
          className="w-20 rounded border border-neutral-300 px-2 py-1"
          value={a}
          onChange={(e) => setA(e.target.value)}
          id="wd-calc-a"
        />
        <label className="text-sm">B:</label>
        <input
          className="w-20 rounded border border-neutral-300 px-2 py-1"
          value={b}
          onChange={(e) => setB(e.target.value)}
          id="wd-calc-b"
        />
        <label className="text-sm">Operation:</label>
        <select
          className="rounded border border-neutral-300 px-2 py-1"
          value={operation}
          onChange={(e) => setOperation(e.target.value)}
          id="wd-calc-operation"
        >
          <option value="add">+</option>
          <option value="subtract">-</option>
          <option value="multiply">×</option>
          <option value="divide">÷</option>
        </select>
        <button
          type="button"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
          onClick={calculate}
        >
          Calculate
        </button>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      {result && (
        <input
          readOnly
          className="rounded border border-neutral-300 px-2 py-1 text-sm"
          value={result}
          id="wd-calc-result"
        />
      )}
    </div>
  );
}
