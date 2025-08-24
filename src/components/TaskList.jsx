import { useTheme } from "../ThemeContext";

export default function TaskList({ tasks, onDelete }) {
  const { theme } = useTheme();

  if (tasks.length === 0) {
    return <p className="empty">No tasks yet!</p>;
  }

  return (
    <ul className={`task-list ${theme}`}>
      {tasks.map((task, index) => (
        <li key={index}>
          <span>{task}</span>
          <button className="delete-btn" onClick={() => onDelete(index)}>❌</button>
        </li>
      ))}
    </ul>
  );
}
