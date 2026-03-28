import { MainLayout } from "../../../components/layout/MainLayout";

export function DashboardPage() {
    return (
        <MainLayout>
            <div className="rounded-3xl bg-white p-6 shadow-sm dark:bg-slate-900">
                <h1 className="text-2xl font-bold">Dashboard</h1>
                <p className="mt-2 text-slate-500 dark:text-slate-400">
                    Estrutura pronta para sistema administrativo enterprise.
                </p>
            </div>
        </MainLayout>
    );
}