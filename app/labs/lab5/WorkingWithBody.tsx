"use client";
import axios from "axios";
import { useState, useEffect } from "react";
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const API = `${HTTP_SERVER}/lab5/todos`;
type Todo = { id: number; title: string; completed: boolean; description: string };
export default function WorkingWithBody() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [todo, setTodo] = useState<{ id: string; title: string; completed: boolean }>({
    id: "1",
    title: "New Task",
    completed: false,
  });
  const fetchTodos = async () => {
    const response = await axios.get(API);
    setTodos(response.data);
  };
  useEffect(() => {
    fetchTodos();
  }, []);
  const createTodo = async () => {
    setErrorMessage(null);
    const response = await axios.post(API, {
      title: todo.title,
      completed: todo.completed,
    });
    setTodos([...todos, response.data]);
  };
  const deleteTodo = async (id: number) => {
    setErrorMessage(null);
    try {
      await axios.delete(`${API}/${id}`);
      setTodos(todos.filter((t) => t.id !== id));
    } catch (error: any) {
      setErrorMessage(error.response?.data?.message ?? "Delete failed");
    }
  };
  const updateTodo = async () => {
    setErrorMessage(null);
    try {
      const response = await axios.put(`${API}/${todo.id}`, {
        title: todo.title,
        completed: todo.completed,
      });
      setTodos(todos.map((t) => (t.id === response.data.id ? response.data : t)));
    } catch (error: any) {
      setErrorMessage(error.response?.data?.message ?? "Update failed");
    }
  };
  return (
    <div id="wd-working-with-body">
      <h4>JSON in the HTTP Body</h4>
      {errorMessage && (
        <div className="mb-2 rounded bg-red-100 px-3 py-2 text-sm text-red-700">
          {errorMessage}
        </div>
      )}
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <input
          id="wd-body-todo-title"
          className="rounded border border-neutral-300 px-2 py-1"
          placeholder="Title"
          value={todo.title}
          onChange={(e) => setTodo({ ...todo, title: e.target.value })}
        />
        <input
          id="wd-body-todo-id"
          className="w-20 rounded border border-neutral-300 px-2 py-1"
          placeholder="ID"
          value={todo.id}
          onChange={(e) => setTodo({ ...todo, id: e.target.value })}
        />
        <label className="flex items-center gap-1 text-sm">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={(e) => setTodo({ ...todo, completed: e.target.checked })}
          />
          Completed
        </label>
      </div>
      <div className="mb-3 flex flex-wrap gap-2">
        <button
          type="button"
          id="wd-create-todo-with-body"
          className="rounded bg-green-600 px-3 py-1.5 text-sm text-white"
          onClick={createTodo}
        >
          POST Create Todo
        </button>
        <button
          type="button"
          id="wd-update-todo-with-body"
          className="rounded bg-yellow-500 px-3 py-1.5 text-sm"
          onClick={updateTodo}
        >
          PUT Update Todo
        </button>
        <a
          id="wd-delete-todo-with-get"
          className="rounded bg-neutral-200 px-3 py-1.5 text-sm text-neutral-700"
          href={`${API}/${todo.id}/delete`}
        >
          GET Delete Todo
        </a>
      </div>
      <ul className="space-y-1">
        {todos.map((t) => (
          <li key={t.id} className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={t.completed} readOnly />
            <span className={t.completed ? "line-through text-neutral-400" : ""}>{t.title}</span>
            <span className="text-neutral-400 text-xs">({t.id})</span>
            <button
              type="button"
              id={`wd-delete-todo-${t.id}`}
              className="rounded bg-red-600 px-2 py-0.5 text-xs text-white"
              onClick={() => deleteTodo(t.id)}
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
