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
    id: "m1",
    name: "Introduction to Node.js",
    description: "Learn Express HTTP routes",
    course: "CS5610",
  });
  const ASSIGNMENT_API_URL = `${HTTP_SERVER}/lab5/assignment`;
  const MODULE_API_URL = `${HTTP_SERVER}/lab5/module`;
  return (
    <div id="wd-working-with-remote-objects">
      <h4>Working With Objects</h4>

      <h5>Retrieving Objects</h5>
      <a
        id="wd-retrieve-assignments"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        href={ASSIGNMENT_API_URL}
      >
        Get Assignment
      </a>

      <h5 className="mt-3">Retrieving Properties</h5>
      <a
        id="wd-retrieve-assignment-title"
        className="text-blue-700 underline"
        href={`${ASSIGNMENT_API_URL}/title`}
      >
        Get Title
      </a>

      <h5 className="mt-3">Modifying Properties</h5>
      <div className="flex flex-wrap items-center gap-2">
        <a
          id="wd-update-assignment-title"
          className="rounded bg-yellow-500 px-3 py-1.5 text-sm"
          href={`${ASSIGNMENT_API_URL}/title/${assignment.title}`}
        >
          Update Title
        </a>
        <input
          id="wd-assignment-title"
          className="rounded border border-neutral-300 px-2 py-1"
          value={assignment.title}
          onChange={(e) => setAssignment({ ...assignment, title: e.target.value })}
        />
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <a
          id="wd-update-assignment-score"
          className="rounded bg-yellow-500 px-3 py-1.5 text-sm"
          href={`${ASSIGNMENT_API_URL}/score/${assignment.score}`}
        >
          Update Score
        </a>
        <input
          id="wd-assignment-score"
          type="number"
          className="rounded border border-neutral-300 px-2 py-1"
          value={assignment.score}
          onChange={(e) => setAssignment({ ...assignment, score: Number(e.target.value) })}
        />
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <a
          id="wd-update-assignment-completed"
          className="rounded bg-yellow-500 px-3 py-1.5 text-sm"
          href={`${ASSIGNMENT_API_URL}/completed/${assignment.completed}`}
        >
          Update Completed
        </a>
        <input
          id="wd-assignment-completed"
          type="checkbox"
          checked={assignment.completed}
          onChange={(e) => setAssignment({ ...assignment, completed: e.target.checked })}
        />
      </div>

      <h5 className="mt-3">Module (On Your Own)</h5>
      <div className="flex flex-wrap gap-2">
        <a
          id="wd-retrieve-module"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
          href={MODULE_API_URL}
        >
          Get Module
        </a>
        <a
          id="wd-retrieve-module-name"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
          href={`${MODULE_API_URL}/name`}
        >
          Get Module Name
        </a>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <a
          id="wd-update-module-name"
          className="rounded bg-yellow-500 px-3 py-1.5 text-sm"
          href={`${MODULE_API_URL}/name/${module.name}`}
        >
          Update Module Name
        </a>
        <input
          id="wd-module-name"
          className="rounded border border-neutral-300 px-2 py-1"
          value={module.name}
          onChange={(e) => setModule({ ...module, name: e.target.value })}
        />
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <a
          id="wd-update-module-description"
          className="rounded bg-yellow-500 px-3 py-1.5 text-sm"
          href={`${MODULE_API_URL}/description/${module.description}`}
        >
          Update Module Description
        </a>
        <input
          id="wd-module-description"
          className="rounded border border-neutral-300 px-2 py-1"
          value={module.description}
          onChange={(e) => setModule({ ...module, description: e.target.value })}
        />
      </div>
    </div>
  );
}
