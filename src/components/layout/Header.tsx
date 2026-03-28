import { ThemeToggle } from "../common/ThemeToggle";
import { useAuth } from "../../features/auth/hooks/useAuth";

export function Header() {
    const { user, logout } = useAuth();

    return (
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4 dark:border-slate-800 dark:bg-slate-900">
            <div>
                <h1 className="text-lg font-semibold">Sistema Administrativo</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                    {user?.name}
                </p>
            </div>

            <div className="flex items-center gap-3">
                <ThemeToggle />
                <button
                    onClick={logout}
                    className="rounded-xl border border-slate-300 px-3 py-2 text-sm dark:border-slate-700"
                >
                    Sair
                </button>
            </div>
        </header>
    );
}