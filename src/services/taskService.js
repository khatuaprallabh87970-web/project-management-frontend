import api from "../api/axios";

// Create task
export const createTask = async (data) => {
  const res = await api.post("/tasks", data);
  return res.data;
};

// Get tasks by project
export const getTasksByProject = async (projectId) => {
  const res = await api.get(`/tasks/project/${projectId}`);
  return res.data;
};

// Update task status
export const updateTaskStatus = async (taskId, status) => {
  const res = await api.patch(`/tasks/${taskId}/status`, { status });
  return res.data;
};

export const deleteTask = async (taskId) => {
  const res = await fetch(
    `http://localhost:5000/api/tasks/${taskId}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
  return res.json();
};

export const updateTask = async (taskId, data) => {
  const res = await fetch(
    `http://localhost:5000/api/tasks/${taskId}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(data),
    }
  );
  return res.json();
};
