"use client";
import { useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const API = `${HTTP_SERVER}/lab5/todos`;


export default function WorkingWithRemoteArrays() {
    const [todo, setTodo] = useState({ id: "1" });
    return (
        <div id="wd-working-with-remote-arrays">
            <a id="wd-retrieve-todos"

        className="inline-block bg-blue-600 text-white rounded p-2 mr-2"
            href={API}>
                Get Todos
            </a>


        <a id="wd-retrieve-todo-by-id" href={`${API}/${todo.id}`}>
            Get Todo by ID
        </a>
        <input id="wd-todo-id" value={todo.id}
            onChange={(e) => setTodo({ ...todo, id: e.target.value })} />

        <br />

        <a id="wd-retrieve-completed-todos" href={`${API}?completed=true`}>
            Get Completed Todos
        </a>

        <br />

        <a id="wd-create-todo" href={`${API}/create`}>Create Todo</a>
        
        <br />
        <a id="wd-remove-todo" href={`${API}/${todo.id}/delete`}>
            Remove Todo with ID = {todo.id}
        </a>
        <br />

        <a href={`${API}/${todo.id}/title/${todo.title}`} id="wd-update-todo-title">
        Update Todo
        </a>
        <input value={todo.id} onChange={(e) => setTodo({ ...todo, id: e.target.value })} />
        <input value={todo.title} onChange={(e) => setTodo({ ...todo, title: e.target.value })} />
        </div>
    )
}