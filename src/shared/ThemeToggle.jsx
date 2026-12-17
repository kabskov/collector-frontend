import { useState } from "react";

function ThemeToggle() {
    const [theme, setTheme] = useState(localStorage.getItem("theme")); // null = følg enheden

    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = theme ? theme === "dark" : systemDark;

    function toggle() {
        const next = isDark ? "light" : "dark";
        localStorage.setItem("theme", next);
        document.documentElement.dataset.theme = next;
        setTheme(next);
    }

    return (
        <button onClick={toggle}>
            {isDark ? "Lyst tema" : "Mørkt tema"}
        </button>
    );
}

export default ThemeToggle;