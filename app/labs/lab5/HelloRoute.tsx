"use client";

import { useEffect, useState } from "react";
import * as client from "./client";

export default function HelloRoute() {
  const [hello, setHello] = useState<{ message?: string }>({});
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void client.fetchHello()
      .then(setHello)
      .catch((error: unknown) => {
        console.error("Could not fetch the Next.js hello route:", error);
        setError(
          error instanceof Error ? error.message : "An unknown error occurred",
        );
      });
  }, []);

  return (
    <div id="wd-hello-route">
      <h4>Next.js Route Handler</h4>
      {error ? (
        <p role="alert">Could not fetch hello: {error}</p>
      ) : (
        <p id="wd-hello-response">{hello.message ?? "Loading..."}</p>
      )}
    </div>
  );
}
