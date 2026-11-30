"use client";

import { useState } from "react";

export default function WorkingWithRemoteObjects() {
  const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
  const [assignment, setAssignment] = useState({
    id: 1,
    title: "NodeJS Assignment",
    description: "Create a NodeJS server with ExpressJS",
    due: "2021-10-10",
    completed: false,
    score: 0,
  });
  const [module, setModule] = useState({
    id: "1",
    name: "Introduction to NodeJS",
    description: "Learn the fundamentals of NodeJS",
    course: "Web Development",
  });
  const ASSIGNMENT_API_URL = `${HTTP_SERVER}/lab5/assignment`;
  const MODULE_API_URL = `${HTTP_SERVER}/lab5/module`;

  return (
    <div id="wd-working-with-remote-objects">
      <h4>Retrieving Objects</h4>
      <div className="flex gap-3 mt-3 flex-wrap">
        <a
          id="wd-retrieve-assignments"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
          href={`${HTTP_SERVER}/lab5/assignment`}
        >
          Get Assignment
        </a>
        <a
          id="wd-retrieve-module"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
          href={MODULE_API_URL}
        >
          Get Module
        </a>
      </div>
      <h4>Retrieving Properties</h4>
      <div className="flex gap-3 mt-3 flex-wrap">
        <a
          id="wd-retrieve-assignment-title"
          href={`${ASSIGNMENT_API_URL}/title`}
        >
          Get Title
        </a>
        <a id="wd-retrieve-module-name" href={`${MODULE_API_URL}/name`}>
          Get Module Name
        </a>
      </div>
      <h4>Modifying Properties</h4>
      <div className="flex gap-3 mt-3 flex-wrap">
        <input
          id="wd-assignment-title"
          aria-label="Assignment title"
          className="rounded border p-2"
          value={assignment.title}
          onChange={(e) =>
            setAssignment({ ...assignment, title: e.target.value })
          }
        />
        <a
          id="wd-update-assignment-title"
          href={`${ASSIGNMENT_API_URL}/title/${encodeURIComponent(assignment.title)}`}
        >
          Update Title
        </a>
      </div>
      <div className="flex gap-3 mt-3 flex-wrap">
        <input
          id="wd-assignment-score"
          aria-label="Assignment score"
          type="number"
          className="rounded border p-2"
          value={assignment.score}
          onChange={(e) =>
            setAssignment({ ...assignment, score: Number(e.target.value) })
          }
        />
        <a
          id="wd-update-assignment-score"
          href={`${ASSIGNMENT_API_URL}/score/${assignment.score}`}
        >
          Update Score
        </a>
      </div>
      <div className="flex gap-3 mt-3 flex-wrap">
        <input
          id="wd-assignment-completed"
          aria-label="Assignment completed"
          type="checkbox"
          checked={assignment.completed}
          onChange={(e) =>
            setAssignment({ ...assignment, completed: e.target.checked })
          }
        />
        <a
          id="wd-update-assignment-completed"
          href={`${ASSIGNMENT_API_URL}/completed/${assignment.completed}`}
        >
          Update Completed
        </a>
      </div>
      <div className="flex gap-3 mt-3 flex-wrap">
        <input
          id="wd-module-name"
          aria-label="Module name"
          className="rounded border p-2"
          value={module.name}
          onChange={(e) => setModule({ ...module, name: e.target.value })}
        />
        <a
          id="wd-update-module-name"
          href={`${MODULE_API_URL}/name/${encodeURIComponent(module.name)}`}
        >
          Update Module Name
        </a>
      </div>
      <div className="flex gap-3 mt-3 flex-wrap">
        <input
          id="wd-module-description"
          aria-label="Module description"
          className="rounded border p-2"
          value={module.description}
          onChange={(e) =>
            setModule({ ...module, description: e.target.value })
          }
        />
        <a
          id="wd-update-module-description"
          href={`${MODULE_API_URL}/description/${encodeURIComponent(module.description)}`}
        >
          Update Module Description
        </a>
      </div>
    </div>
  );
}