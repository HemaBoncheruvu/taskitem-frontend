import { useState } from "react";
import "./App.css";

const API_BASE = "https://taskitem.onrender.com/api/tasks";

type Task = {
  id: number;
  title: string;
  description: string;
};

function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [searchId, setSearchId] = useState("");

  const [tasks, setTasks] = useState<Task[]>([]);
  const [toast, setToast] = useState("");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  
  const addTask = async () => {
    if (!title) {
      showToast("❌ Title is required");
      return;
    }

    try {
      const res = await fetch(API_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description }),
      });

      if (!res.ok) throw new Error();

      const data: Task = await res.json();
      setTasks((prev) => [...prev, data]);
      showToast("✅ Task added successfully");

      setTitle("");
      setDescription("");
    } catch {
      showToast("❌ Error adding task");
    }
  };

 
  const getTask = async () => {
    try {
      const res = await fetch(`${API_BASE}/${searchId}`);
      if (!res.ok) throw new Error();

      const data: Task = await res.json();
      setTasks([data]);
      showToast("✅ Task fetched successfully");
    } catch {
      showToast("❌ Task not found");
    }
  };

  return (
  <div className="page">
    <h1 className="title">Task</h1>

    {toast && <div className="toast">{toast}</div>}

    <div className="layout">
      
      <div className="forms">
        <div className="card">
          <h2>Add Task</h2>
          <input
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            placeholder="Task Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button onClick={addTask}>Add Task</button>
        </div>

        <div className="card">
          <h2>Get Task By ID</h2>
          <input
            placeholder="Enter Task ID"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
          />
          <button onClick={getTask}>Search</button>
        </div>
      </div>

    
      {tasks.length > 0 && (
        <div className="table-container">
          <table className="task-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task.id}>
                  <td>{task.id}</td>
                  <td>{task.title}</td>
                  <td>{task.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  </div>
);

}

export default App;
