"use client";

import { useEffect, useState } from "react";
import * as client from "./client";

export default function WorkingWithRemoteObjectsAsynchronously() {
  const [assignment, setAssignment] = useState<client.Assignment | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAssignmentOnLoad = async () => {
      try {
        setAssignment(await client.fetchAssignment());
      } catch (error) {
        console.error("Could not fetch the assignment:", error);
        setError(
          error instanceof Error ? error.message : "An unknown error occurred",
        );
      }
    };

    void fetchAssignmentOnLoad();
  }, []);

  const updateTitle = async () => {
    if (!assignment) {
      const message = "Assignment has not loaded yet.";
      console.error(message);
      setError(message);
      return;
    }

    setError(null);
    try {
      setAssignment(await client.updateTitle(assignment.title));
    } catch (error) {
      console.error("Could not update the assignment title:", error);
      setError(
        error instanceof Error ? error.message : "An unknown error occurred",
      );
    }
  };

  return (
    <div id="wd-working-with-remote-objects-async">
      <h4>Working with Remote Objects Asynchronously</h4>
      <pre id="wd-assignment-json">
        {assignment ? JSON.stringify(assignment, null, 2) : "Loading assignment..."}
      </pre>
      <input
        id="wd-assignment-title-async"
        aria-label="Assignment title"
        className="rounded border p-2"
        value={assignment?.title ?? ""}
        disabled={!assignment}
        onChange={(e) =>
          setAssignment((current) =>
            current ? { ...current, title: e.target.value } : current,
          )
        }
      />
      <button
        id="wd-update-assignment-title-async"
        type="button"
        disabled={!assignment}
        onClick={updateTitle}
      >
        Update Title
      </button>
      {error && <p role="alert">Could not update assignment: {error}</p>}
    </div>
  );
}
