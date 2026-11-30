"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Module from "./Module";
import Lesson from "./Lesson";
import ModulesControls from "./ModulesControls";
import { findModulesForCourse } from "../../client";
export default function Modules() {
  const { cid } = useParams();
  const [modules, setModules] = useState<any[]>([]);

  useEffect(() => {
    if (!cid) return;
    findModulesForCourse(String(cid))
      .then(setModules)
      .catch(() => setModules([]));
  }, [cid]);

  return (
    <div>
      <ModulesControls />
      <ul id="wd-modules" className="m-0 list-none p-0">
        {modules.map((module) => (
          <Module key={module._id} module={module}>
            {module.lessons?.map((lesson: any) => (
              <Lesson key={lesson._id} title={lesson.name} />
            ))}
          </Module>
        ))}
      </ul>
    </div>
  );
}
