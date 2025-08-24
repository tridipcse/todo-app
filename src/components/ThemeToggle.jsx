import { useTheme } from "../ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button className="theme-btn" onClick={toggleTheme}>
      Toggle {theme === "light" ? "Dark" : "Light"} Mode
    </button>
  );
}
