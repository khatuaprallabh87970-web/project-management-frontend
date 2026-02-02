import { useEffect, useState } from "react";
import {
  DragDropContext,
  Droppable,
  Draggable,
} from "@hello-pangea/dnd";
import {
  getTasksByProject,
  updateTaskStatus,
} from "../services/taskService";
import TaskCard from "./TaskCard";

const columns = ["todo", "in-progress", "done"];

const columnStyles = {
  todo: {
    background: "#eef2ff",
    border: "1px solid #c7d2fe",
  },
  "in-progress": {
    background: "#fff7ed",
    border: "1px solid #fed7aa",
  },
  done: {
    background: "#ecfdf5",
    border: "1px solid #a7f3d0",
  },
};

export default function TaskBoard({ projectId }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTasks();
  }, [projectId]);

  const loadTasks = async () => {
    try {
      const data = await getTasksByProject(projectId);
      setTasks(data);
    } finally {
      setLoading(false);
    }
  };

  const onDragEnd = async (result) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    )
      return;

    await updateTaskStatus(draggableId, destination.droppableId);

    setTasks((prev) =>
      prev.map((t) =>
        t._id === draggableId
          ? { ...t, status: destination.droppableId }
          : t
      )
    );
  };

  if (loading) return <p>Loading tasks...</p>;

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div
  style={{
    display: "flex",
    gap: "24px",
    overflowX: "auto",
    paddingBottom: "10px",
  }}
>
        {columns.map((status) => (
          <Droppable droppableId={status} key={status}>
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                style={{
  minWidth: "260px",
  maxWidth: "260px",
  minHeight: "200px",
  background: "#f4f4f4",
  padding: "12px",
  borderRadius: "8px",
  flexShrink: 0,
}}
              >
                <h4 style={{ textTransform: "uppercase" }}>
                  {status.replace("-", " ")}
                </h4>

                {tasks.filter((t) => t.status === status).length === 0 ? (
  <p
    style={{
      fontSize: "13px",
      color: "#6b7280",
      marginTop: "10px",
      textAlign: "center",
    }}
  >
    No tasks here
  </p>
) : (
  tasks
    .filter((t) => t.status === status)
    .map((task, index) => (
      <Draggable
        key={task._id}
        draggableId={task._id}
        index={index}
      >
        {(provided) => (
          <TaskCard task={task} provided={provided} />
        )}
      </Draggable>
    ))
)}

                {provided.placeholder}
              </div>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>
  );
}
