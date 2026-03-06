import React, { useEffect, useState } from "react";
import { Employee } from "./types";
import { getEmployee, createEmployee, updateEmployee, deleteEmployee } from "./api";
import EmployeeList from "./Components/EmployeeList";
import ProjectSection from "./Components/ProjectSection";
import DepartmentSection from "./Components/DepartmentSection";

const App: React.FC = () => {
  const [employee, setEmployee] = useState<Employee[]>([]);
  const [full_name, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [role, setRole] = useState<string>("");
  const [activeSection, setActiveSection] = useState<"employee" | "project" | "department">("employee");

  const fetchEmployee = async () => {
    try {
      const data = await getEmployee();
      setEmployee(data);
    } catch (error) {
      console.error("Error fetching employees:", error);
    }
  };

  useEffect(() => { fetchEmployee(); }, []);

  const handleCreate = async () => {
    try {
      await createEmployee({ full_name, email, role });
      setFullName(""); setEmail(""); setRole("");
      fetchEmployee();
    } catch (error) {
      console.error("Error creating employee:", error);
    }
  };

  const handleUpdate = async (emp: Employee) => {
    try {
      await updateEmployee(emp.employee_id, emp);
      fetchEmployee();
    } catch (error) {
      console.error("Error updating employee:", error);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteEmployee(id);
      fetchEmployee();
    } catch (error) {
      console.error("Error deleting employee:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="flex justify-center gap-6 mb-10">
        <button onClick={() => setActiveSection("employee")} className={`px-6 py-3 rounded-lg font-semibold transition ${activeSection === "employee" ? "bg-blue-600 text-white" : "bg-gray-200"}`}>Employee Section</button>
        <button onClick={() => setActiveSection("project")} className={`px-6 py-3 rounded-lg font-semibold transition ${activeSection === "project" ? "bg-green-600 text-white" : "bg-gray-200"}`}>Project Section</button>
        <button onClick={() => setActiveSection("department")} className={`px-6 py-3 rounded-lg font-semibold transition ${activeSection === "department" ? "bg-purple-600 text-white" : "bg-gray-200"}`}>Department Section</button>
      </div>

      {activeSection === "employee" && (
        <div className="p-10 max-w-5xl mx-auto bg-white rounded-xl shadow-lg">
          <h2 className="text-3xl font-bold text-blue-600 mb-6 text-center">Employee CRUD</h2>
          <div className="mb-8 flex flex-col gap-4">
            <input type="text" value={full_name} onChange={(e) => setFullName(e.target.value)} placeholder="Full name" className="w-full p-3 border rounded" />
            <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full p-3 border rounded" />
            <input type="text" value={role} onChange={(e) => setRole(e.target.value)} placeholder="Role" className="w-full p-3 border rounded" />
            <button onClick={handleCreate} className="w-full bg-blue-600 text-white py-3 rounded">Add Employee</button>
          </div>
          <EmployeeList employee={employee} onToggle={handleUpdate} onDelete={handleDelete} />
        </div>
      )}
      {activeSection === "project" && <ProjectSection />}
      {activeSection === "department" && <DepartmentSection />}
    </div>
  );
};

export default App;