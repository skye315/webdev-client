
"use client";

import { useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function WorkingWithRemoteObjects() {
  const [assignment, setAssignment] = useState({
    id: 1,
    title: "NodeJS Assignment",
    description: "Create a NodeJS server with ExpressJS",
    due: "2021-10-10",
    completed: false,
    score: 0,
  });

  const [module, setModule] = useState({
    id: "M1",
    name: "Introduction to NodeJS",
    description: "Learn the basics of NodeJS and Express",
    course: "CS4550",
  });

  const ASSIGNMENT_API_URL = `${HTTP_SERVER}/lab5/assignment`;
  const MODULE_API_URL = `${HTTP_SERVER}/lab5/module`;

  return (
    <div id="wd-working-with-remote-objects">
      <h4>Retrieving Objects</h4>
      <a
        id="wd-retrieve-assignments"
        className="inline-block rounded bg-blue-600 px-3 py-1.5 text-sm text-white mr-2"
        href={`${HTTP_SERVER}/lab5/assignment`}
      >
        Get Assignment
      </a>

      <h4>Retrieving Properties</h4>
      <a
        id="wd-retrieve-assignment-title"
        className="inline-block rounded bg-blue-600 px-3 py-1.5 text-sm text-white mr-2"
        href={`${HTTP_SERVER}/lab5/assignment/title`}
      >
        Get Title
      </a>

      <h4>Modifying Properties</h4>

      <input
        id="wd-assignment-title"
        value={assignment.title}
        onChange={(e) =>
            setAssignment({...assignment, title: e.target.value })
        }
      />

      <a
        id="wd-update-assignment-title"
        className="inline-block rounded bg-blue-600 px-3 py-1.5 text-sm text-white mr-2"
        href={`${ASSIGNMENT_API_URL}/title/${assignment.title}`}
      >
        Update Title
      </a>

      <br />

      <input
        id="wd-assignment-score"
        type="number"
        value={assignment.score}
        onChange={(e) =>
            setAssignment({ ...assignment, score: Number(e.target.value) })
        }
        />

        <a
          id="wd-update-assignment-score"
          className="inline-block rounded bg-blue-600 px-3 py-1.5 text-sm text-white mr-2"
          href={`${ASSIGNMENT_API_URL}/score/${assignment.score}`}
          >
            Update Score
        </a>

        <br />

        <input
          id="wd-assignment-completed"
          type="checkbox"
          checked={assignment.completed}
          onChange={(e) =>
            setAssignment({ ...assignment, completed: e.target.checked })
          }
          />

        <a
          id="wd-update-assignment-completed"
          className="inline-block rounded bg-blue-600 px-3 py-1.5 text-sm text-white ml-2"
          href={`${ASSIGNMENT_API_URL}/completed/${assignment.completed}`}
          >
            Update Completed
          </a>

        <h4>Working With Modules</h4>

        <h4>Retrieving Objects</h4>

        <a
          className="inline-block rounded bg-blue-600 px-3 py-1.5 text-sm text-white mr-2"
          href={MODULE_API_URL}
        >
            Get Module
        </a>

        <h4>Retrieving Properties</h4>
        <a
          className="inline-block rounded bg-blue-600 px-3 py-1.5 text-sm text-white mr-2"
          href={`${MODULE_API_URL}/name`}
        >
            Get Module Name
        </a>

        <h4>Modifying Properties</h4>
        <input
          value={module.name}
          onChange={(e) => 
            setModule({ ...module, name: e.target.value })
          }
        />

        <a
          className="inline-block rounded bg-blue-600 px-3 py-1.5 text-sm text-white mr-2"
          href={`${MODULE_API_URL}/name/${encodeURIComponent(module.name)}`}
        >
            Update Module Name
        </a>

        <br />

        <input
          value={module.description}
          onChange={(e) =>
            setModule({ ...module, description: e.target.value })
          }
        />

        <a
          className="inline-block rounded bg-blue-600 px-3 py-1.5 text-sm text-white mr-2"
          href={`${MODULE_API_URL}/description/${encodeURIComponent(module.description)}`}
        >
            Update Module Description
          </a>

        
    </div>
  );
}
