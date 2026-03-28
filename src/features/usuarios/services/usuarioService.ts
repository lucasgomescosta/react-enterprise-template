import { api } from "../../../services/api";
import type { PageResponse } from "../../../shared/types/paged.types";
import type { Usuario, UsuarioFilter } from "../types/usuario.types";

export const usuarioService = {
    async listar(filter: UsuarioFilter) {
        const { data } = await api.get<PageResponse<Usuario>>("/usuarios", {
            params: filter,
        });
        return data;
    },
};