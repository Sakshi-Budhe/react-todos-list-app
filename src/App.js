import React, { useEffect, useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const [darkMode, setDarkMode] = useState(false);

  // Load tasks
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks"));
    if (saved) setTasks(saved);
  }, []);

  // Save tasks
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add task
  const addTask = () => {
    if (!task.trim()) return;

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTasks([newTask, ...tasks]);
    setTask("");
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
    setEditId(null);
    setEditText("");
  };

  // Toggle complete
  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  // Start edit
  const startEdit = (t) => {
    setEditId(t.id);
    setEditText(t.text);
  };

  // Save edit
  const saveEdit = () => {
    if (!editText.trim()) return;

    setTasks(
      tasks.map((t) =>
        t.id === editId ? { ...t, text: editText } : t
      )
    );

    setEditId(null);
    setEditText("");
  };

  // Filter tasks
  const filteredTasks = tasks.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  // Stats
  const total = tasks.length;
  const done = tasks.filter((t) => t.completed).length;
  const left = total - done;

  return (
    <div style={darkMode ? styles.dark : styles.light}>
      <h1>🔥 To-Do App</h1>

      {/* DARK MODE */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        style={styles.toggleBtn}
      >
        {darkMode ? "Light Mode ☀️" : "Dark Mode 🌙"}
      </button>

      {/* STATS */}
      <p>
        Total: {total} | Done: {done} | Left: {left}
      </p>

      {/* INPUT */}
      <div style={styles.inputBox}>
        <input
          value={editId ? editText : task}
          onChange={(e) =>
            editId ? setEditText(e.target.value) : setTask(e.target.value)
          }
          placeholder="Enter task..."
          style={styles.input}
        />

        <button onClick={editId ? saveEdit : addTask} style={styles.addBtn}>
          {editId ? "Save" : "Add"}
        </button>
      </div>

      {/* FILTER */}
      <div style={styles.filters}>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("active")}>Active</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>

      {/* LIST */}
      <ul style={styles.list}>
        {filteredTasks.map((t) => (
          <li key={t.id} style={styles.item}>
            
            <span
              onClick={() => toggleTask(t.id)}
              style={{
                cursor: "pointer",
                textDecoration: t.completed ? "line-through" : "none",
                opacity: t.completed ? 0.6 : 1,
                fontSize: "16px",
              }}
            >
              {t.text}
            </span>

            <div>
              <button onClick={() => startEdit(t)}>Edit</button>
              <button onClick={() => deleteTask(t.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* 🎨 STYLES */
const styles = {
  light: {
    textAlign: "center",
    fontFamily: "Arial",
    background: "#fff",
    minHeight: "100vh",
    padding: "20px",
    color: "#000",
  },
  dark: {
    textAlign: "center",
    fontFamily: "Arial",
    background: "#121212",
    minHeight: "100vh",
    padding: "20px",
    color: "#fff",
  },
  inputBox: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginTop: "20px",
  },
  input: {
    padding: "10px",
    width: "250px",
  },
  addBtn: {
    padding: "10px 15px",
    background: "green",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
  filters: {
    marginTop: "15px",
  },
  list: {
    listStyle: "none",
    padding: 0,
    marginTop: "20px",
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    width: "350px",
    margin: "10px auto",
    padding: "10px",
    border: "1px solid gray",
  },
  toggleBtn: {
    padding: "8px 12px",
    marginTop: "10px",
    cursor: "pointer",
  },
};

export default App;
