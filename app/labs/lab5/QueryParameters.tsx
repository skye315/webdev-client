"use client";
import { useState } from "react";

export default function QueryParameters() {
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const [a, setA] = useState("34");
const [b, setB] = useState("23");

return (
    <div id="wd-query-parameters">
        <h4>Query Parameters</h4>

    <input
      className="rounded border border-gray-400 p-2 m-1"
      value={a}
      onChange={(e) => setA(e.target.value)}
      />

    <input
      className="rounded border border-gray-400 p-2 m-1"
      value={b}
      onChange={(e) => setB(e.target.value)}
    />

    <div className="flex gap-3 mt-3 flex-wrap">
        <a
            id="wd-query-parameter-add"
            className="rounded bg-blue-600 text-white p-2"
            href={`${HTTP_SERVER}/lab5/calculator?operation=add&a=${a}&b=${b}`}>
              Add {a} + {b}
        </a>

        <a
            id="wd-query-parameter-subtract"
            className="rounded bg-blue-600 text-white p-2"
            href={`${HTTP_SERVER}/lab5/calculator?operation=subtract&a=${a}&b=${b}`}>
              Subtract {a} - {b}
        </a>

        <a
            id="wd-query-parameter-multiply"
            className="rounded bg-blue-600 text-white p-2"
            href={`${HTTP_SERVER}/lab5/calculator?operation=multiply&a=${a}&b=${b}`}>
              Multiply {a} * {b}
        </a>

        <a
            id="wd-query-parameter-divide"
            className="rounded bg-blue-600 text-white p-2"
            href={`${HTTP_SERVER}/lab5/calculator?operation=divide&a=${a}&b=${b}`}>
              Divide {a} / {b}
        </a>
    </div>
</div>
);
}