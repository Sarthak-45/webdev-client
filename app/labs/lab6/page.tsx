"use client";
import { useEffect, useState } from "react";
import axios from "axios";

const SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function Lab6() {
  const [status, setStatus] = useState<any>(null);
  const [todos, setTodos] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [newTodo, setNewTodo] = useState("");

  useEffect(() => {
    axios.get(`${SERVER}/lab6/status`).then((r) => setStatus(r.data)).catch(() => {});
    axios.get(`${SERVER}/lab6/todos`).then((r) => setTodos(r.data)).catch(() => {});
    axios.get(`${SERVER}/api/users`).then((r) => setUsers(r.data)).catch(() => {});
  }, []);

  const addTodo = async () => {
    if (!newTodo.trim()) return;
    const { data } = await axios.post(`${SERVER}/lab6/todos`, { title: newTodo, completed: false });
    setTodos([...todos, data]);
    setNewTodo("");
  };

  const deleteTodo = async (id: string) => {
    await axios.delete(`${SERVER}/lab6/todos/${id}`);
    setTodos(todos.filter((t) => t._id !== id));
  };

  const toggleTodo = async (todo: any) => {
    const { data } = await axios.put(`${SERVER}/lab6/todos/${todo._id}`, { completed: !todo.completed });
    setTodos(todos.map((t) => (t._id === todo._id ? data : t)));
  };

  return (
    <div id="wd-lab6" style={{ padding: "1rem" }}>
      <h1>Lab 6: MongoDB</h1>
      <hr />

      <h2>MongoDB Connection Status</h2>
      {status ? (
        <ul>
          <li>Connected: {String(status.mongo)}</li>
          <li>DATABASE_CONNECTION_STRING: {status.DATABASE_CONNECTION_STRING}</li>
        </ul>
      ) : (
        <p>Loading status...</p>
      )}
      <hr />

      <h2>Todos</h2>
      <div>
        <input
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="New todo title"
          style={{ marginRight: "0.5rem" }}
        />
        <button onClick={addTodo}>Add Todo</button>
      </div>
      <ul>
        {todos.map((todo) => (
          <li key={todo._id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo)}
              style={{ marginRight: "0.5rem" }}
            />
            {todo.title}
            <button onClick={() => deleteTodo(todo._id)} style={{ marginLeft: "0.5rem" }}>
              Delete
            </button>
          </li>
        ))}
      </ul>
      <hr />

      <h2>Users</h2>
      <ul>
        {users.slice(0, 10).map((u: any) => (
          <li key={u._id}>
            {u.firstName} {u.lastName} — {u.role}
          </li>
        ))}
      </ul>
    </div>
  );
}
