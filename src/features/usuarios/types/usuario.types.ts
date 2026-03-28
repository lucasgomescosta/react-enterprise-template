export type Usuario = {
    id: string;
    nome: string;
    email: string;
    perfil: string;
};

export type UsuarioFilter = {
    nome?: string;
    page: number;
    size: number;
};