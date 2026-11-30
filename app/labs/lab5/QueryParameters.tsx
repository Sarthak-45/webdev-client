"use client";
import { useState } from "react";
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
export default function QueryParameters() {
  const [a, setA] = useState("34");
  const [b, setB] = useState("23");
  return (
    <div id="wd-query-parameters">
      <h4>Query Parameters</h4>
      <input
        className="me-2 rounded border border-neutral-300 px-2 py-1"
        value={a}
        onChange={(e) => setA(e.target.value)}
        id="wd-query-parameter-a"
      />
      <input
        className="rounded border border-neutral-300 px-2 py-1"
        value={b}
        onChange={(e) => setB(e.target.value)}
        id="wd-query-parameter-b"
      />
      <ul className="mt-2 list-none space-y-1 p-0">
        <li>
          <a
            id="wd-query-parameter-add"
            className="text-blue-700 underline"
            href={`${HTTP_SERVER}/lab5/calculator?operation=add&a=${a}&b=${b}`}
          >
            Add {a} + {b}
          </a>
        </li>
        <li>
          <a
            id="wd-query-parameter-subtract"
            className="text-blue-700 underline"
            href={`${HTTP_SERVER}/lab5/calculator?operation=subtract&a=${a}&b=${b}`}
          >
            Subtract {a} - {b}
          </a>
        </li>
        <li>
          <a
            id="wd-query-parameter-multiply"
            className="text-blue-700 underline"
            href={`${HTTP_SERVER}/lab5/calculator?operation=multiply&a=${a}&b=${b}`}
          >
            Multiply {a} × {b}
          </a>
        </li>
        <li>
          <a
            id="wd-query-parameter-divide"
            className="text-blue-700 underline"
            href={`${HTTP_SERVER}/lab5/calculator?operation=divide&a=${a}&b=${b}`}
          >
            Divide {a} ÷ {b}
          </a>
        </li>
      </ul>
    </div>
  );
}
