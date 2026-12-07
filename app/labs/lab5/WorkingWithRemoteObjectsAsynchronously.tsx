"use client";
import { useState, useEffect } from "react";
import * as client from "./client";

export default function WorkingWithRemoteObjectsAsynchronously() {
const [assignment, setAssignment] = useState({
  title: "",
  completed: false,
});
const [newTitle, setNewTitle] = useState("");
const fetchAssignment = async () => {
  const data = await client.fetchAssignment();
  setAssignment(data);
  setNewTitle(data.title);
};
const updateTitle = async () => {
  setAssignment(await client.updateTitle(newTitle));
};
useEffect(() => { fetchAssignment(); }, []);

return(
  <div id="wd-working-with-objects-asynchronously">
  <h3>Working with Objects Asynchronously</h3>

  <h4>Assignment</h4>

  <p>{assignment.completed ? "Completed" : "Not completed"}</p>

  <input
    value={newTitle}
    onChange={(e) => setNewTitle(e.target.value)}
    className="border rounded p-2 mr-2"
    />
    
  <button
    onClick={updateTitle}
    className="rounded bg-blue-600 px-3 py-1.5 text-white"
    >
      Update Title 
  </button>

  <pre>{JSON.stringify(assignment, null, 2)}</pre>
  </div>
);
}