import { useState } from "react";
import { deleteTask, updateTask } from "../services/taskService";

export default function TaskCard({ task, provided }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || "");

  const handleSave = async () => {
    await updateTask(task._id, { title, description });
    setEditing(false);
    window.location.reload();
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this task?")) return;
    await deleteTask(task._id);
    window.location.reload();
  };

  const priorityColors = {
    low: "#22c55e",
    medium: "#f59e0b",
    high: "#ef4444",
  };

  return (
    <div
      ref={provided.innerRef}
      {...provided.draggableProps}
      {...provided.dragHandleProps}
      style={{
        background: "#ffffff",
        padding: "12px",
        marginBottom: "10px",
        borderRadius: "8px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        cursor: "grab",
        ...provided.draggableProps.style,
      }}
    >
      {editing ? (
        <>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ width: "100%", marginBottom: "6px" }}
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{ width: "100%", fontSize: "12px" }}
          />
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setEditing(false)}>Cancel</button>
        </>
      ) : (
        <>
          {/* PRIORITY BADGE */}
          <span
            style={{
              fontSize: "11px",
              fontWeight: "bold",
              color: "white",
              background: priorityColors[task.priority || "medium"],
              padding: "2px 8px",
              borderRadius: "12px",
              display: "inline-block",
              marginBottom: "6px",
            }}
          >
            {task.priority || "medium"}
          </span>

          {/* TITLE */}
          <strong>{task.title}</strong>

          {/* DESCRIPTION */}
          {task.description && (
            <p style={{ fontSize: "12px", marginTop: "4px" }}>
              {task.description}
            </p>
          )}

          {/* CREATED TIMESTAMP */}
          <p
            style={{
              fontSize: "11px",
              color: "#888",
              marginTop: "6px",
            }}
          >
            Created: {new Date(task.createdAt).toLocaleString()}
          </p>

          {/* UPDATED TIMESTAMP (only if changed) */}
          {task.updatedAt && task.updatedAt !== task.createdAt && (
            <p
              style={{
                fontSize: "11px",
                color: "#aaa",
              }}
            >
              Updated: {new Date(task.updatedAt).toLocaleString()}
            </p>
          )}

          {/* ACTION BUTTONS */}
          <div style={{ marginTop: "8px" }}>
            <button onClick={() => setEditing(true)}>Edit</button>
            <button
              onClick={handleDelete}
              style={{ color: "red", marginLeft: "6px" }}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}
