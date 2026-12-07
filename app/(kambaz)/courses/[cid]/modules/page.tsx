"use client";

import { useParams } from "next/navigation";
import Module from "./Module";
import Lesson from "./Lesson";
import * as db from "../../../database";
import * as client from "../../client";

export default function Modules() {
  const { cid } = useParams();
  const modules = db.modules.filter((module) => module.course === cid);
  const setModules = useModulesStore((state) => state.setModules);
  const addModule = useModuleStore((state) => state.addModule);
  const onAddModule = async () => {
  const created = await client.createModuleForCourse(courseId, {
    name: moduleName,
  });
  addModule(created);
};
const deleteModule = useModulesStore((state) => state.deleteModule);
const onRemoveModule = async (moduleId: string) => {
  await client.deleteModule(moduleId);
  deleteModule(moduleId);
};

const updateModule = useModulesStore((state) => state.updateModule);
const onUpdateModule = async (module) => {
  const saved = await client.updateModule(module);
  updateModule(saved);
};
  const load = async () => {
  setModules(await client.findModulesForCourse(courseId));
};
useEffect(() => {
  load();
}, [courseId]);
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          className="rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm"
        >
          Collapse All
        </button>
        <button
          type="button"
          className="rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm"
        >
          View Progress
        </button>
        <select
          defaultValue="publish-all"
          className="rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm"
        >
          <option value="publish-all">Publish All</option>
          <option value="unpublish-all">Unpublish All</option>
        </select>
        <button
          type="button"
          className="rounded border border-red-600 bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
        >
          + Module
        </button>
      </div>
      <ul id="wd-modules" className="m-0 list-none p-0">
        {modules.map((module) => (
          <Module key={module._id} title={module.name}>
            {module.lessons?.map((lesson) => (
              <Lesson key={lesson._id} title={lesson.name} />
            ))}
          </Module>
        ))}
      </ul>
    </div>
  );
}