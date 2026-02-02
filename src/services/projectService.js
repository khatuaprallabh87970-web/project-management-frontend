import api from "../api/axios";

// Get all projects
export const getProjects = async () => {
  const res = await api.get("/projects");
  return res.data;
};

// Create project
export const createProject = async (data) => {
  const res = await api.post("/projects", data);
  return res.data;
};

// Get project by ID
export const getProjectById = async (projectId) => {
  const res = await api.get(`/projects/${projectId}`);
  return res.data;
};

// Delete project
export const deleteProject = async (projectId) => {
  const res = await api.delete(`/projects/${projectId}`);
  return res.data;
};
