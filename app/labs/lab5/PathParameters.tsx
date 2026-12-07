
"use client";

import { useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function PathParameters() {
  const [a, setA] = useState("34");
  const [b, setB] = useState("23");

  return (
    <div id="wd-path-parameters">
      <h3>Path Parameters</h3>

      <input
        type="number"
        className="border border-gray-400 rounded p-2 mr-2"
        value={a}
        onChange={(e) => setA(e.target.value)}
      />

      <input
        type="number"
        className="border border-gray-400 rounded p-2 mr-2"
        value={b}
        onChange={(e) => setB(e.target.value)}
      />

      <a
        id="wd-path-parameter-add"
        className="inline-block bg-blue-600 text-white rounded p-2 mr-2"
        href={`${HTTP_SERVER}/lab5/add/${a}/${b}`}
      >
        Add {a} + {b}
      </a>

      <a
        id="wd-path-parameter-subtract"
        className="inline-block bg-blue-600 text-white rounded p-2 mr-2"
        href={`${HTTP_SERVER}/lab5/subtract/${a}/${b}`}
      >
        Subtract {a} - {b}
      </a>

      <a
        id="wd-path-parameter-multiply"
        className="inline-block bg-blue-600 text-white rounded p-2 mr-2"
        href={`${HTTP_SERVER}/lab5/multiply/${a}/${b}`}
      >
        Multiply {a} × {b}
      </a>

      <a
        id="wd-path-parameter-divide"
        className="inline-block bg-blue-600 text-white rounded p-2"
        href={`${HTTP_SERVER}/lab5/divide/${a}/${b}`}
      >
        Divide {a} ÷ {b}
      </a>
    </div>
  );
}
