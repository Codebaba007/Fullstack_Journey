// src/pages/TaskDetailPage.jsx

import { useNavigate, useParams } from "react-router-dom";
import { useBoard } from "../context/BoardContext";

function TaskDetailPage() {
  const { taskId } = useParams();
  const { tasks, toggleTask, deleteTask } = useBoard();
  const navigate = useNavigate();

  const task = tasks.find((item) => item.id === taskId);

  if (!task) {
    return (
      <>
        <h1>Task Not Found</h1>

        <div className="card">
          <div className="status-banner warning">
            <strong>Unknown Task ID:</strong> <code>{taskId}</code>
          </div>

          <div className="button-group">
            <button type="button" onClick={() => navigate("/board")}>
              Back to Board
            </button>
          </div>
        </div>
      </>
    );
  }

  function handleDelete() {
    deleteTask(task.id);
    navigate("/board");
  }

  return (
    <>
      <h1>{task.title}</h1>

      <div className="card">
        <h2>Task Specification</h2>
        <p>{task.notes}</p>

        <div className="stats-grid">
          <div className="stat-box">
            <span className="stat-label">Task ID</span>
            <span className="stat-value">{task.id}</span>
          </div>

          <div className="stat-box">
            <span className="stat-label">Track</span>
            <span className="stat-value">{task.track}</span>
          </div>

          <div className="stat-box">
            <span className="stat-label">Status</span>
            <span className="stat-value">{task.status}</span>
          </div>
        </div>

        <div className="button-group">
          <button
            type="button"
            className="success"
            onClick={() => toggleTask(task.id)}
          >
            {task.status === "Done" ? "Mark as Todo" : "Mark as Done"}
          </button>

          <button type="button" className="danger" onClick={handleDelete}>
            Delete Task
          </button>

          <button
            type="button"
            className="secondary"
            onClick={() => navigate("/board")}
          >
            Back to Board
          </button>
        </div>
      </div>
    </>
  );
}

export default TaskDetailPage;