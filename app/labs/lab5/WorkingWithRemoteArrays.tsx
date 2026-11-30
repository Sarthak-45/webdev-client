"use client";
import { useState } from "react";
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
export default function WorkingWithRemoteArrays() {
  const [todo, setTodo] = useState({
    id: "1",
    title: "NodeJS Assignment",
    completed: false,
    description: "Create a NodeJS server with ExpressJS",
  });
  const API = `${HTTP_SERVER}/lab5/todos`;
  return (
    <div id="wd-working-with-arrays">
      <h4>Working with Arrays</h4>

      <h5>Retrieving Arrays</h5>
      <a id="wd-retrieve-todos" className="text-blue-700 underline" href={API}>
        Get Todos
      </a>

      <h5 className="mt-3">Retrieving an Item from an Array by ID</h5>
      <div className="flex flex-wrap items-center gap-2">
        <a
          id="wd-retrieve-todo-by-id"
          className="text-blue-700 underline"
          href={`${API}/${todo.id}`}
        >
          Get Todo by ID
        </a>
        <input
          id="wd-todo-id"
          className="rounded border border-neutral-300 px-2 py-1"
          value={todo.id}
          onChange={(e) => setTodo({ ...todo, id: e.target.value })}
        />
      </div>

      <h5 className="mt-3">Filtering Array Items</h5>
      <a
        id="wd-retrieve-completed-todos"
        className="text-blue-700 underline"
        href={`${API}?completed=true`}
      >
        Get Completed Todos
      </a>

      <h5 className="mt-3">Creating new Items in an Array</h5>
      <a id="wd-create-todo" className="text-blue-700 underline" href={`${API}/create`}>
        Create Todo
      </a>

      <h5 className="mt-3">Removing from an Array</h5>
      <a
        id="wd-remove-todo"
        className="text-blue-700 underline"
        href={`${API}/${todo.id}/delete`}
      >
        Remove Todo with ID = {todo.id}
      </a>

      <h5 className="mt-3">Updating an Item in an Array</h5>
      <div className="flex flex-wrap items-center gap-2">
        <a
          id="wd-update-todo-title"
          className="text-blue-700 underline"
          href={`${API}/${todo.id}/title/${todo.title}`}
        >
          Update Todo
        </a>
        <input
          className="rounded border border-neutral-300 px-2 py-1"
          value={todo.id}
          onChange={(e) => setTodo({ ...todo, id: e.target.value })}
        />
        <input
          className="rounded border border-neutral-300 px-2 py-1"
          value={todo.title}
          onChange={(e) => setTodo({ ...todo, title: e.target.value })}
        />
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <a
          id="wd-update-todo-completed"
          className="text-blue-700 underline"
          href={`${API}/${todo.id}/completed/${todo.completed}`}
        >
          Complete Todo ID = {todo.id}
        </a>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={(e) => setTodo({ ...todo, completed: e.target.checked })}
        />
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <a
          id="wd-update-todo-description"
          className="text-blue-700 underline"
          href={`${API}/${todo.id}/description/${todo.description}`}
        >
          Describe Todo ID = {todo.id}
        </a>
        <input
          className="rounded border border-neutral-300 px-2 py-1"
          value={todo.description}
          onChange={(e) => setTodo({ ...todo, description: e.target.value })}
        />
      </div>
    </div>
  );
}
