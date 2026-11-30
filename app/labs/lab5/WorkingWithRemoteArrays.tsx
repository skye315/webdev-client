"use client";

import { useState } from "react";

export default function WorkingWithRemoteArrays() {
  const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
  const API = `${HTTP_SERVER}/lab5/todos`;
  const [todo, setTodo] = useState({
    id: "1",
    title: "Task 1",
    completed: false,
    description: "Description for Task 1",
  });

  return (
    <div id="wd-working-with-remote-arrays">
      <h4>Retrieving Arrays</h4>
      <a id="wd-retrieve-todos" href={API}>
        Get Todos
      </a>
      <a
        id="wd-retrieve-completed-todos"
        href={`${API}?completed=true`}
      >
        Get Completed Todos
      </a>
      <a id="wd-create-todo" href={`${API}/create`}>
        Create Todo
      </a>
      <h4>Get Todo by ID</h4>
      <input
        id="wd-todo-id"
        aria-label="Todo ID"
        type="number"
        min="1"
        className="rounded border p-2"
        value={todo.id}
        onChange={(e) => setTodo({ ...todo, id: e.target.value })}
      />
      <a id="wd-retrieve-todo-by-id" href={`${API}/${todo.id}`}>
        Get Todo by ID
      </a>
      <a id="wd-remove-todo" href={`${API}/${todo.id}/delete`}>
        Remove Todo with ID = {todo.id}
      </a>
      <input
        id="wd-todo-title"
        aria-label="Todo title"
        className="rounded border p-2"
        value={todo.title}
        onChange={(e) => setTodo({ ...todo, title: e.target.value })}
      />
      <a
        id="wd-update-todo-title"
        href={`${API}/${todo.id}/title/${encodeURIComponent(todo.title)}`}
      >
        Update Todo
      </a>
      <input
        id="wd-todo-description"
        aria-label="Todo description"
        className="rounded border p-2"
        value={todo.description}
        onChange={(e) => setTodo({ ...todo, description: e.target.value })}
      />
      <a
        id="wd-update-todo-description"
        href={`${API}/${todo.id}/description/${encodeURIComponent(todo.description)}`}
      >
        Describe Todo ID = {todo.id}
      </a>
      <input
        id="wd-todo-completed"
        aria-label="Todo completed"
        type="checkbox"
        checked={todo.completed}
        onChange={(e) => setTodo({ ...todo, completed: e.target.checked })}
      />
      <a
        id="wd-update-todo-completed"
        href={`${API}/${todo.id}/completed/${todo.completed}`}
      >
        Complete Todo ID = {todo.id}
      </a>
    </div>
  );
}
