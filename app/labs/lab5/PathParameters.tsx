"use client";
import { useState } from "react";
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
export default function PathParameters() {
  const [a, setA] = useState("34");
  const [b, setB] = useState("23");
  return (
    <div id="wd-path-parameters">
      <h4>Path Parameters</h4>
      <input
        className="me-2 rounded border border-neutral-300 px-2 py-1"
        value={a}
        onChange={(e) => setA(e.target.value)}
        id="wd-path-parameter-a"
      />
      <input
        className="rounded border border-neutral-300 px-2 py-1"
        value={b}
        onChange={(e) => setB(e.target.value)}
        id="wd-path-parameter-b"
      />
      <ul className="mt-2 list-none space-y-1 p-0">
        <li>
          <a
            id="wd-path-parameter-add"
            className="text-blue-700 underline"
            href={`${HTTP_SERVER}/lab5/add/${a}/${b}`}
          >
            Add {a} + {b}
          </a>
        </li>
        <li>
          <a
            id="wd-path-parameter-subtract"
            className="text-blue-700 underline"
            href={`${HTTP_SERVER}/lab5/subtract/${a}/${b}`}
          >
            Subtract {a} - {b}
          </a>
        </li>
        <li>
          <a
            id="wd-path-parameter-multiply"
            className="text-blue-700 underline"
            href={`${HTTP_SERVER}/lab5/multiply/${a}/${b}`}
          >
            Multiply {a} × {b}
          </a>
        </li>
        <li>
          <a
            id="wd-path-parameter-divide"
            className="text-blue-700 underline"
            href={`${HTTP_SERVER}/lab5/divide/${a}/${b}`}
          >
            Divide {a} ÷ {b}
          </a>
        </li>
      </ul>
    </div>
  );
}
