import React, { useState, useEffect } from "react";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState({ title: "", description: "" });

  // ✅ Fetch all tasks
  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:5000/api/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error("Failed to fetch tasks", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ✅ Create Task
  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:5000/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormData({ title: "", description: "" });
        fetchTasks();
      }
    } catch (error) {
      console.error("Create task failed", error);
    }
  };

  // ✅ Update Task
  const handleUpdate = async (id, updatedTask) => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`http://localhost:5000/api/tasks/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(updatedTask),
      });

      if (response.ok) {
        fetchTasks();
      }
    } catch (error) {
      console.error("Update failed", error);
    }
  };

  // ✅ Delete Task
  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`http://localhost:5000/api/tasks/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.ok) {
        fetchTasks();
      }
    } catch (error) {
      console.error("Delete failed", error);
    }
  };

  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>📌 Dashboard</h2>

      <button onClick={handleLogout} style={{ marginBottom: "20px" }}>
        🚪 Logout
      </button>

      {/* Create Task Form */}
      <form onSubmit={handleCreate}>
        <input
          type="text"
          placeholder="Task Title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
        />
        <br /><br />
        <input
          type="text"
          placeholder="Task Description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          required
        />
        <br /><br />
        <button type="submit">➕ Add Task</button>
      </form>

      <hr />

      {/* Task List */}
      <h3>Your Tasks</h3>
      {tasks.length === 0 ? (
        <p>No tasks yet</p>
      ) : (
        tasks.map((task) => (
          <div
            key={task._id}
            style={{
              border: "1px solid #ddd",
              margin: "10px 0",
              padding: "10px",
            }}
          >
            <h4>{task.title}</h4>
            <p>{task.description}</p>
            <p>Status: {task.completed ? "✅ Completed" : "⏳ Pending"}</p>

            <button
              onClick={() =>
                handleUpdate(task._id, { completed: !task.completed })
              }
            >
              {task.completed ? "Mark Incomplete" : "Mark Complete"}
            </button>

            <button onClick={() => handleDelete(task._id)}>🗑️ Delete</button>
          </div>
        ))
      )}
    </div>
  );
}

export default Dashboard;

