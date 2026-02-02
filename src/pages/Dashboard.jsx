import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { isAuthenticated, logout } from "../services/auth";
import {
  getProjects,
  createProject,
  deleteProject,
} from "../services/projectService";
import { createTask } from "../services/taskService";
import TaskBoard from "../components/TaskBoard";

export default function Dashboard() {
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [taskInputs, setTaskInputs] = useState({});
  const [loading, setLoading] = useState(true);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login");
      return;
    }
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const data = await getProjects();
      setProjects(data);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    await createProject({ title, description });
    setTitle("");
    setDescription("");
    fetchProjects();
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm("Delete this project?")) return;
    await deleteProject(id);
    fetchProjects();
  };

  const handleCreateTask = async (projectId) => {
    if (!taskInputs[projectId]?.title) return;

    await createTask({
  title: taskInputs[projectId].title,
  description: taskInputs[projectId].description || "",
  projectId,
  status: "todo",
  priority: taskInputs[projectId].priority || "medium",
});

    setTaskInputs({
      ...taskInputs,
      [projectId]: { title: "", description: "" },
    });

    fetchProjects();
  };

  if (loading) return <p style={{ padding: "40px" }}>Loading...</p>;

  return (
    <div
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "30px",
      }}
    >
      {/* HEADER */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h1>Project Dashboard</h1>
        <button
          onClick={() => {
            logout();
            navigate("/login");
          }}
        >
          Logout
        </button>
      </div>

      <hr />

      {/* CREATE PROJECT */}
      <form onSubmit={handleCreateProject} style={{ marginBottom: "40px" }}>
        <h3>Create Project</h3>
        <input
          placeholder="Project title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <br />
        <textarea
          placeholder="Project description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <br />
        <button type="submit">Create Project</button>
      </form>

      {/* PROJECT LIST */}
      {projects.map((project) => (
        <div
          key={project._id}
          style={{
            background: "#f9fafb",
            padding: "20px",
            borderRadius: "10px",
            marginBottom: "50px",
          }}
        >
          <h2>{project.title}</h2>
          <p>{project.description}</p>

          {/* CREATE TASK */}
          <div
            style={{
              background: "#fff",
              padding: "15px",
              borderRadius: "8px",
              marginBottom: "20px",
              width: "300px",
            }}
          >
            <h4>Create Task</h4>
            <input
              placeholder="Task title"
              value={taskInputs[project._id]?.title || ""}
              onChange={(e) =>
                setTaskInputs({
                  ...taskInputs,
                  [project._id]: {
                    ...taskInputs[project._id],
                    title: e.target.value,
                  },
                })
              }
            />
            <br />
            <textarea
              placeholder="Task description"
              value={taskInputs[project._id]?.description || ""}
              onChange={(e) =>
                setTaskInputs({
                  ...taskInputs,
                  [project._id]: {
                    ...taskInputs[project._id],
                    description: e.target.value,
                  },
                })
              }
            />
            <select
  value={taskInputs[project._id]?.priority || "medium"}
  onChange={(e) =>
    setTaskInputs({
      ...taskInputs,
      [project._id]: {
        ...taskInputs[project._id],
        priority: e.target.value,
      },
    })
  }
  style={{
    marginTop: "8px",
    padding: "6px",
    width: "100%",
  }}
>
  <option value="low">Low Priority</option>
  <option value="medium">Medium Priority</option>
  <option value="high">High Priority</option>
</select>

            <br />
            <button
  onClick={() => handleCreateTask(project._id)}
  disabled={!taskInputs[project._id]?.title}
  style={{
    opacity: taskInputs[project._id]?.title ? 1 : 0.5,
    cursor: taskInputs[project._id]?.title ? "pointer" : "not-allowed",
  }}
>
  Add Task
</button>
          </div>

          {/* KANBAN */}
          <TaskBoard projectId={project._id} />

          <button
            style={{ marginTop: "20px", color: "red" }}
            onClick={() => handleDeleteProject(project._id)}
          >
            Delete Project
          </button>
        </div>
      ))}
    </div>
  );
}
