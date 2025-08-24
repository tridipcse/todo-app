import { useState, useEffect } from "react";
import { ThemeContext } from "./ThemeContext";
import ThemeToggle from "./components/ThemeToggle";
import TaskList from "./components/TaskList";

export default function App() {
  const [tasks, setTasks] = useState([]);         // list of tasks
  const [newTask, setNewTask] = useState("");     // input value
  const [theme, setTheme] = useState("light");    // light/dark

  // useEffect: notify when theme changes
  useEffect(() => {
    const msg = `Theme changed to ${theme === "light" ? "Light Mode" : "Dark Mode"}`;
    console.log(msg);
    alert(msg);
  }, [theme]);

  const addTask = () => {
    const t = newTask.trim();
    if (!t) return;
    setTasks(prev => [...prev, t]);
    setNewTask("");
  };

  const deleteTask = (index) => {
    setTasks(prev => prev.filter((_, i) => i !== index));
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={`app ${theme}`}>
        <h1>📝 To-Do List</h1>

        <ThemeToggle />

        <div className="task-input">
          <input
            type="text"
            placeholder="Enter a new task…"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
          />
          <button onClick={addTask}>Add Task</button>
        </div>

        <TaskList tasks={tasks} onDelete={deleteTask} />
      </div>
    </ThemeContext.Provider>
  );
}
