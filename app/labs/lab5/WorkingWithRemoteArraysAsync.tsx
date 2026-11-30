"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { FaPencilAlt, FaPlusCircle, FaTrash } from "react-icons/fa";
import { TiDelete } from "react-icons/ti";
import * as client from "./client";

const getErrorMessage = (error: unknown) => {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    return error.response?.data?.message ?? error.message;
  }
  return error instanceof Error ? error.message : "An unknown error occurred";
};

export default function WorkingWithRemoteArraysAsynchronously() {
  const [todos, setTodos] = useState<client.Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [createError, setCreateError] = useState<string | null>(null);
  const [postError, setPostError] = useState<string | null>(null);
  const [removeError, setRemoveError] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const fetchTodosOnLoad = async () => {
      try {
        setTodos(await client.fetchTodos());
      } catch (error) {
        console.error("Could not fetch todos:", error);
        setError(
          error instanceof Error ? error.message : "An unknown error occurred",
        );
      } finally {
        setLoading(false);
      }
    };

    void fetchTodosOnLoad();
  }, []);

  const createNewTodo = async () => {
    setCreateError(null);
    try {
      setTodos(await client.createNewTodo());
    } catch (error) {
      console.error("Could not create todo:", error);
      setCreateError(
        error instanceof Error ? error.message : "An unknown error occurred",
      );
    }
  };

  const postNewTodo = async () => {
    setPostError(null);
    try {
      const newTodo = await client.postNewTodo({
        title: "New Posted Todo",
        completed: false,
      });
      setTodos((currentTodos) => [...currentTodos, newTodo]);
    } catch (error) {
      console.error("Could not post todo:", error);
      setPostError(
        error instanceof Error ? error.message : "An unknown error occurred",
      );
    }
  };

  const removeTodo = async (todo: client.Todo) => {
    setRemoveError(null);
    try {
      setTodos(await client.removeTodo(todo));
    } catch (error) {
      console.error("Could not remove todo:", error);
      setRemoveError(
        error instanceof Error ? error.message : "An unknown error occurred",
      );
    }
  };

  const deleteTodo = async (todo: client.Todo) => {
    setErrorMessage(null);
    try {
      await client.deleteTodo(todo);
      setTodos((currentTodos) =>
        currentTodos.filter((currentTodo) => currentTodo.id !== todo.id),
      );
    } catch (error) {
      console.error("Could not delete todo:", error);
      setErrorMessage(getErrorMessage(error));
    }
  };

  const editTodo = (todo: client.Todo) => {
    setTodos((currentTodos) =>
      currentTodos.map((currentTodo) =>
        currentTodo.id === todo.id
          ? { ...currentTodo, editing: true }
          : currentTodo,
      ),
    );
  };

  const updateTodo = async (todo: client.Todo) => {
    setErrorMessage(null);
    const { id, title, completed, description } = todo;
    const updatedTodo = { id, title, completed, description };
    try {
      await client.updateTodo(updatedTodo);
      setTodos((currentTodos) =>
        currentTodos.map((currentTodo) =>
          currentTodo.id === todo.id
            ? { ...currentTodo, ...updatedTodo, editing: todo.editing }
            : currentTodo,
        ),
      );
    } catch (error) {
      console.error("Could not update todo:", error);
      setErrorMessage(getErrorMessage(error));
    }
  };

  return (
    <div id="wd-working-with-remote-arrays-async">
      <h4>Working with Remote Arrays Asynchronously</h4>
      {loading && <p>Loading todos...</p>}
      {error && <p role="alert">Could not fetch todos: {error}</p>}
      {createError && <p role="alert">Could not create todo: {createError}</p>}
      {postError && <p role="alert">Could not post todo: {postError}</p>}
      {removeError && <p role="alert">Could not remove todo: {removeError}</p>}
      {errorMessage && (
        <p
          id="wd-todo-error-message"
          role="alert"
          className="rounded bg-red-100 px-3 py-2 text-red-800"
        >
          {errorMessage}
        </p>
      )}
      {!loading && !error && (
        <>
          <button
            type="button"
            id="wd-create-todo-async"
            aria-label="Create todo"
            title="Create todo"
            onClick={() => void createNewTodo()}
          >
            <FaPlusCircle className="cursor-pointer text-green-600" />
          </button>
          <button
            type="button"
            id="wd-post-todo"
            aria-label="Post todo"
            title="Post todo"
            onClick={() => void postNewTodo()}
          >
            <FaPlusCircle className="cursor-pointer text-blue-600" />
          </button>
          <ul id="wd-todos">
            {todos.map((todo) => (
              <li key={todo.id}>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  aria-label={`Completed: ${todo.title}`}
                  onChange={(event) =>
                    void updateTodo({
                      ...todo,
                      completed: event.target.checked,
                    })
                  }
                />
                {todo.editing ? (
                  <input
                    aria-label={`Edit title for todo ${todo.id}`}
                    autoFocus
                    value={todo.title}
                    onChange={(event) =>
                      setTodos((currentTodos) =>
                        currentTodos.map((currentTodo) =>
                          currentTodo.id === todo.id
                            ? { ...currentTodo, title: event.target.value }
                            : currentTodo,
                        ),
                      )
                    }
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        void updateTodo({ ...todo, editing: false });
                      }
                    }}
                  />
                ) : (
                  <span className={todo.completed ? "line-through" : ""}>
                    {todo.title}
                  </span>
                )}
                <button
                  type="button"
                  id={`wd-edit-todo-${todo.id}`}
                  aria-label={`Edit ${todo.title}`}
                  title={`Edit ${todo.title}`}
                  onClick={() => editTodo(todo)}
                >
                  <FaPencilAlt className="cursor-pointer text-blue-600" />
                </button>
                <button
                  type="button"
                  id={`wd-remove-todo-${todo.id}`}
                  aria-label={`Remove ${todo.title}`}
                  title={`Remove ${todo.title}`}
                  onClick={() => void removeTodo(todo)}
                >
                  <FaTrash className="cursor-pointer text-red-600" />
                </button>
                <button
                  type="button"
                  id={`wd-delete-todo-${todo.id}`}
                  aria-label={`Delete ${todo.title}`}
                  title={`Delete ${todo.title}`}
                  onClick={() => void deleteTodo(todo)}
                >
                  <TiDelete className="cursor-pointer text-2xl text-red-600" />
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
