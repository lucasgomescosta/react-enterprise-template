import type { ReactNode } from "react";

type Column<T> = {
    key: keyof T | string;
    title: string;
    render?: (row: T) => ReactNode;
};

type Props<T> = {
    data: T[];
    columns: Column<T>[];
};

export function AppTable<T extends Record<string, unknown>>({
    data,
    columns,
}: Props<T>) {
    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <table className="min-w-full">
                <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800">
                        {columns.map((column) => (
                            <th key={String(column.key)} className="px-4 py-3 text-left text-sm font-semibold">
                                {column.title}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.map((row, index) => (
                        <tr key={index} className="border-b border-slate-100 dark:border-slate-800">
                            {columns.map((column) => (
                                <td key={String(column.key)} className="px-4 py-3 text-sm">
                                    {column.render
                                        ? column.render(row)
                                        : String(row[column.key as keyof T] ?? "")}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}