import React, { useState } from "react"; 
import { Project } from "../types";

interface ProjectProps {
    project: Project[];
    onToggle: (project: Project) => void;
    onDelete: (id: number) => void;
}

const ProjectList: React.FC<ProjectProps> = ({ project, onToggle, onDelete }) => {
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editProjectName, setEditProjectName] = useState<string>("");
    const [editDateCreated, setEditDateCreated] = useState<string>("");
    const [editDescription, setEditDescription] = useState<string>("");

    const handleEdit = (proj: Project) => {
        setEditingId(proj.project_id);
        setEditProjectName(proj.project_name);
        setEditDateCreated(proj.date_created);
        setEditDescription(proj.description);
    };

    const handleSave = (proj: Project) => {
        onToggle({ 
            ...proj, 
            project_name: editProjectName,
            date_created: editDateCreated,
            description: editDescription,
        });
        setEditingId(null);
    };

    return (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-xl shadow divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left">Project Name</th>
                <th className="px-6 py-3 text-left">Date Created</th>
                <th className="px-6 py-3 text-left">Description</th>
                <th className="px-6 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {project.map((proj) => (
                <tr key={proj.project_id} className="hover:bg-gray-50">
                  {editingId === proj.project_id ? (
                    <>
                      <td className="px-6 py-3"><input value={editProjectName} onChange={(e) => setEditProjectName(e.target.value)} className="w-full p-2 border rounded" /></td>
                      <td className="px-6 py-3"><input type="date" value={editDateCreated} onChange={(e) => setEditDateCreated(e.target.value)} className="w-full p-2 border rounded" /></td>
                      <td className="px-6 py-3"><input value={editDescription} onChange={(e) => setEditDescription(e.target.value)} className="w-full p-2 border rounded" /></td>
                      <td className="px-6 py-3 text-center flex justify-center gap-2">
                        <button onClick={() => handleSave(proj)} className="bg-green-600 text-white py-1 px-3 rounded">Save</button>
                        <button onClick={() => setEditingId(null)} className="bg-gray-300 py-1 px-3 rounded">Cancel</button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="px-6 py-3">{proj.project_name}</td>
                      <td className="px-6 py-3">{proj.date_created}</td>
                      <td className="px-6 py-3 whitespace-pre-line">{proj.description}</td>
                      <td className="px-6 py-3 text-center flex justify-center gap-2">
                        <button onClick={() => handleEdit(proj)} className="bg-blue-600 text-white py-1 px-3 rounded">Edit</button>
                        <button onClick={() => onDelete(proj.project_id)} className="bg-red-600 text-white py-1 px-3 rounded">Delete</button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
    );
};

export default ProjectList;