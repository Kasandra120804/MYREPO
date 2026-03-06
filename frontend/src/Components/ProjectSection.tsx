import React, { useEffect, useState } from "react";
import { Project } from "../types";
import { getProject, createProject, updateProject, deleteProject } from "../api";
import ProjectList from "./ProjectList";

const ProjectSection: React.FC = () => {
  const [project, setProject] = useState<Project[]>([]);
  const [project_name, setProjectName] = useState<string>("");
  const [date_created, setDateCreated] = useState<string>("");
  const [description, setDescription] = useState<string>("");

  const fetchProject = async () => {
    try {
      const data = await getProject();
      setProject(data);
    } catch (error) { console.error("Error fetching project", error); }
  };

  useEffect(() => { fetchProject(); }, []);

  const handleCreate = async () => {
    try {
      await createProject({ project_name, date_created, description });
      setProjectName(""); setDateCreated(""); setDescription(""); fetchProject();
    } catch (error) { console.error("Error creating project", error); }
  };

  const handleUpdate = async (proj: Project) => {
    try {
      await updateProject(proj.project_id, proj);
      fetchProject();
    } catch (error) { console.error("Error updating project", error); }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteProject(id);
      fetchProject();
    } catch (error) { console.error("Error deleting project", error); }
  };

  return (
    <div className="p-10 max-w-5xl mx-auto bg-white rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold text-green-600 mb-6 text-center">Project CRUD</h2>
      <div className="mb-8 flex flex-col gap-4">
        <input type="text" value={project_name} onChange={(e) => setProjectName(e.target.value)} placeholder="Project Name" className="w-full p-3 border rounded" />
        <input type="date" value={date_created} onChange={(e) => setDateCreated(e.target.value)} className="w-full p-3 border rounded" />
        <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" className="w-full p-3 border rounded" />
        <button onClick={handleCreate} className="w-full bg-green-600 text-white py-3 rounded">Add</button>
      </div>
      <ProjectList project={project} onToggle={handleUpdate} onDelete={handleDelete} />
    </div>
  );
};
export default ProjectSection;