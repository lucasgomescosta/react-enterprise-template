import { create } from "zustand";

type Theme = "light" | "dark";

type ThemeState = {
    theme: Theme;
    setTheme: (theme: Theme) => void;
    toggleTheme: () => void;
};

const getInitialTheme = (): Theme => {
    const saved = localStorage.getItem("theme");
    return saved === "dark" ? "dark" : "light";
};

export const useThemeStore = create<ThemeState>((set, get) => ({
    theme: getInitialTheme(),

    setTheme: (theme) => {
        localStorage.setItem("theme", theme);
        document.documentElement.classList.toggle("dark", theme === "dark");
        set({ theme });
    },

    toggleTheme: () => {
        const next = get().theme === "light" ? "dark" : "light";
        localStorage.setItem("theme", next);
        document.documentElement.classList.toggle("dark", next === "dark");
        set({ theme: next });
    },
}));