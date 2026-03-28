import { api } from "../../../services/api";
import type {
    LoginRequest,
    LoginResponse,
    RefreshTokenResponse,
} from "../types/auth.types";

export const authService = {
    async login(payload: LoginRequest) {
        const { data } = await api.post<LoginResponse>("/auth/login", payload);
        return data;
    },

    async refreshToken(refreshToken: string) {
        const { data } = await api.post<RefreshTokenResponse>("/auth/refresh", {
            refreshToken,
        });
        return data;
    },
};