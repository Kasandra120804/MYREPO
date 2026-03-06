import React, { useEffect, useState } from "react";
import { Department } from "../types";
import { getDepartment, createDepartment, updateDepartment, deleteDepartment } from "../api";
import DepartmentList from "./DepartmentList";

const DepartmentSection: React.FC = () => {
  const [department, setDepartment] = useState<Department[]>([]);
  const [department_name, setDepartmentName] = useState<string>("");
  const [location, setLocation] = useState<string>("");

  const fetchDepartment = async () => {
    try {
      const data = await getDepartment();
      setDepartment(data);
    } catch (error) { console.error("Error fetching department", error); }
  };

  useEffect(() => { fetchDepartment(); }, []);

  const handleCreate = async () => {
    try {
      await createDepartment({ department_name, location });
      setDepartmentName(""); setLocation(""); fetchDepartment();
    } catch (error) { console.error("Error creating department", error); }
  };

  const handleUpdate = async (dep: Department) => {
    try {
      await updateDepartment(dep.department_id, dep);
      fetchDepartment();
    } catch (error) { console.error("Error updating department", error); }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteDepartment(id);
      fetchDepartment();
    } catch (error) { console.error("Error deleting department", error); }
  };

  return (
    <div className="p-10 max-w-5xl mx-auto bg-white rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold text-purple-600 mb-6 text-center">Department CRUD</h2>
      <div className="mb-8 flex flex-col gap-4">
        <input type="text" value={department_name} onChange={(e) => setDepartmentName(e.target.value)} placeholder="Department Name" className="w-full p-3 border rounded" />
        <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Location" className="w-full p-3 border rounded" />
        <button onClick={handleCreate} className="w-full bg-purple-600 text-white py-3 rounded">Add</button>
      </div>
      <DepartmentList department={department} onToggle={handleUpdate} onDelete={handleDelete} />
    </div>
  );
};
export default DepartmentSection;