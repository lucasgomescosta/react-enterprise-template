type Props = {
    page: number;
    totalPages: number;
    onChange: (page: number) => void;
};

export function Pagination({ page, totalPages, onChange }: Props) {
    return (
        <div className="mt-4 flex items-center gap-2">
            <button
                disabled={page === 0}
                onClick={() => onChange(page - 1)}
                className="rounded-lg border px-3 py-2 disabled:opacity-50"
            >
                Anterior
            </button>

            <span className="text-sm">
                Página {page + 1} de {totalPages}
            </span>

            <button
                disabled={page + 1 >= totalPages}
                onClick={() => onChange(page + 1)}
                className="rounded-lg border px-3 py-2 disabled:opacity-50"
            >
                Próxima
            </button>
        </div>
    );
}