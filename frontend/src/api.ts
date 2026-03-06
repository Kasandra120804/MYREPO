import axios from "axios";

// This MUST match the path('api/v1/', ...) in your main urls.py
const API_URL = "http://127.0.0.1:8000/api/v1/"; 

const api = axios.create({
  baseURL: API_URL,
});

// Employee CRUD
export const getEmployee = async () => (await api.get("employee/")).data;
export const createEmployee = async (data: any) => (await api.post("employee/", data)).data;
export const updateEmployee = async (id: number, data: any) => (await api.put(`employee/${id}/`, data)).data;
export const deleteEmployee = async (id: number) => (await api.delete(`employee/${id}/`)).data;

// Project CRUD
export const getProject = async () => (await api.get("project/")).data;
export const createProject = async (data: any) => (await api.post("project/", data)).data;
export const updateProject = async (id: number, data: any) => (await api.put(`project/${id}/`, data)).data;
export const deleteProject = async (id: number) => (await api.delete(`project/${id}/`)).data;

// Department CRUD
export const getDepartment = async () => (await api.get("department/")).data;
export const createDepartment = async (data: any) => (await api.post("department/", data)).data;
export const updateDepartment = async (id: number, data: any) => (await api.put(`department/${id}/`, data)).data;
export const deleteDepartment = async (id: number) => (await api.delete(`department/${id}/`)).data;