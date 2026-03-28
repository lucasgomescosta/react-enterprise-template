import { useTheme } from "../../shared/hooks/useTheme";

export function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="rounded-xl border border-slate-300 px-3 py-2 text-sm dark:border-slate-700"
        >
            {theme === "light" ? "🌙 Escuro" : "☀️ Claro"}
        </button>
    );
}