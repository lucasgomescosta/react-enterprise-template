import { useLoadingStore } from "../../shared/store/loadingStore";

export function LoadingOverlay() {
    const isLoading = useLoadingStore((state) => state.isLoading);

    if (!isLoading) return null;

    return (
        <div className="fixed inset-0 z-[9999] grid place-items-center bg-black/20 backdrop-blur-sm">
            <div className="rounded-2xl bg-white px-6 py-4 shadow-xl dark:bg-slate-900">
                <span className="text-sm font-medium">Carregando...</span>
            </div>
        </div>
    );
}