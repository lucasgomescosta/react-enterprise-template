import { Link } from "react-router-dom";
import { useAuth } from "../../features/auth/hooks/useAuth";

export function Sidebar() {
    const { hasRole } = useAuth();

    return (
        <aside className="w-64 border-r border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="mb-6 text-lg font-bold">Admin Panel</h2>

            <nav className="space-y-2">
                <Link className="block rounded-xl px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800" to="/">
                    Dashboard
                </Link>

                {hasRole("ADMIN") && (
                    <Link
                        className="block rounded-xl px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800"
                        to="/usuarios"
                    >
                        Usuários
                    </Link>
                )}
            </nav>
        </aside>
    );
}