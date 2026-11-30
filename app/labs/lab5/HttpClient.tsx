"use client";
import axios from "axios";
import { useState, useEffect } from "react";
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const ASSIGNMENT_API = `${HTTP_SERVER}/lab5/assignment`;
export default function HttpClient() {
  const [welcomeOnClick, setWelcomeOnClick] = useState("");
  const [assignment, setAssignment] = useState({
    id: 1,
    title: "NodeJS Assignment",
    description: "Create a NodeJS server with ExpressJS",
    due: "2021-10-10",
    completed: false,
    score: 0,
  });
  const fetchWelcomeOnClick = async () => {
    const response = await axios.get(`${HTTP_SERVER}/lab5/welcome`);
    setWelcomeOnClick(response.data);
  };
  const fetchAssignment = async () => {
    const response = await axios.get(ASSIGNMENT_API);
    setAssignment(response.data);
  };
  const updateTitle = async () => {
    const response = await axios.get(`${ASSIGNMENT_API}/title/${assignment.title}`);
    setAssignment(response.data);
  };
  useEffect(() => {
    fetchAssignment();
  }, []);
  return (
    <div id="wd-http-client">
      <h4>HTTP Client</h4>
      <button
        type="button"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        onClick={fetchWelcomeOnClick}
      >
        Fetch Welcome
      </button>
      <p>
        Response from server: <b>{welcomeOnClick}</b>
      </p>
      <h5 className="mt-3">Assignment (loaded on mount)</h5>
      <p className="text-sm text-neutral-600">Title: {assignment.title}</p>
      <div className="flex flex-wrap items-center gap-2">
        <input
          id="wd-async-assignment-title"
          className="rounded border border-neutral-300 px-2 py-1"
          value={assignment.title}
          onChange={(e) => setAssignment({ ...assignment, title: e.target.value })}
        />
        <button
          type="button"
          id="wd-update-assignment-title-fetch"
          className="rounded bg-yellow-500 px-3 py-1.5 text-sm"
          onClick={updateTitle}
        >
          Update Title
        </button>
      </div>
    </div>
  );
}
