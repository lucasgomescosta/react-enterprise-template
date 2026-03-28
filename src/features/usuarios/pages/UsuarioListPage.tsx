import { useEffect, useState } from "react";
import { MainLayout } from "../../../components/layout/MainLayout";
import { AppTable } from "../../../components/common/AppTable";
import { Pagination } from "../../../components/common/Pagination";
import { usuarioService } from "../services/usuarioService";
import type { Usuario } from "../types/usuario.types";

export function UsuarioListPage() {
    const [usuarios, setUsuarios] = useState<Usuario[]>([]);
    const [nome, setNome] = useState("");
    const [page, setPage] = useState(0);
    const [size] = useState(10);
    const [totalPages, setTotalPages] = useState(0);

    async function carregar() {
        const response = await usuarioService.listar({
            nome,
            page,
            size,
        });

        setUsuarios(response.content);
        setTotalPages(response.totalPages);
    }

    useEffect(() => {
        carregar();
    }, [page]);

    async function handleFiltrar() {
        setPage(0);
        const response = await usuarioService.listar({
            nome,
            page: 0,
            size,
        });

        setUsuarios(response.content);
        setTotalPages(response.totalPages);
    }

    return (
        <MainLayout>
            <div className="mb-6">
                <h1 className="text-2xl font-bold">Usuários</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                    Listagem com filtros e paginação
                </p>
            </div>

            <div className="mb-4 flex gap-3">
                <input
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    placeholder="Filtrar por nome"
                    className="w-80 rounded-xl border border-slate-300 px-4 py-3 dark:border-slate-700 dark:bg-slate-900"
                />
                <button
                    onClick={handleFiltrar}
                    className="rounded-xl bg-slate-900 px-4 py-3 text-white dark:bg-slate-100 dark:text-slate-900"
                >
                    Filtrar
                </button>
            </div>

            <AppTable
                data={usuarios}
                columns={[
                    { key: "nome", title: "Nome" },
                    { key: "email", title: "E-mail" },
                    { key: "perfil", title: "Perfil" },
                ]}
            />

            <Pagination page={page} totalPages={totalPages} onChange={setPage} />
        </MainLayout>
    );
}