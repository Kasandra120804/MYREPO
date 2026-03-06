import React, { useState } from "react"; 
import { Department } from "../types";

interface DepartmentProps {
    department: Department[];
    onToggle: (department: Department) => void;
    onDelete: (id: number) => void;
}

const DepartmentList: React.FC<DepartmentProps> = ({ department, onToggle, onDelete }) => {
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editDepartmentName, setEditDepartmentName] = useState<string>("");
    const [editLocation, setEditLocation] = useState<string>("");

    const handleEdit = (dep: Department) => {
        setEditingId(dep.department_id);
        setEditDepartmentName(dep.department_name);
        setEditLocation(dep.location);
    };

    const handleSave = (dep: Department) => {
        onToggle({ 
            ...dep, 
            department_name: editDepartmentName,
            location: editLocation,
        });
        setEditingId(null);
    };

    const handleCancel = () => {
        setEditingId(null);
    };

    return ( 
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-xl shadow divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left">Department Name</th>
                <th className="px-6 py-3 text-left">Location</th>
                <th className="px-6 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {department.map((dep) => (
                <tr key={dep.department_id} className="hover:bg-gray-50">
                  {editingId === dep.department_id ? (
                    <>
                      <td className="px-6 py-3">
                        <input type="text" value={editDepartmentName} onChange={(e) => setEditDepartmentName(e.target.value)} className="w-full p-2 border rounded" />
                      </td>
                      <td className="px-6 py-3">
                        <input type="text" value={editLocation} onChange={(e) => setEditLocation(e.target.value)} className="w-full p-2 border rounded" />
                      </td>
                      <td className="px-6 py-3 text-center flex justify-center gap-2">
                        <button onClick={() => handleSave(dep)} className="bg-green-600 text-white py-1 px-3 rounded">Save</button>
                        <button onClick={handleCancel} className="bg-gray-300 py-1 px-3 rounded">Cancel</button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="px-6 py-3">{dep.department_name}</td>
                      <td className="px-6 py-3">{dep.location}</td>
                      <td className="px-6 py-3 text-center flex justify-center gap-2">
                        <button onClick={() => handleEdit(dep)} className="bg-blue-600 text-white py-1 px-3 rounded">Edit</button>
                        <button onClick={() => onDelete(dep.department_id)} className="bg-red-600 text-white py-1 px-3 rounded">Delete</button>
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

export default DepartmentList;