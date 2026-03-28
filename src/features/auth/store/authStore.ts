import { create } from "zustand";
import type { AuthUser, Role } from "../types/auth.types";
import { tokenManager } from "../utils/token";

type AuthState = {
    user: AuthUser | null;
    isAuthenticated: boolean;
    setSession: (payload: { user: AuthUser; accessToken: string; refreshToken: string }) => void;
    logout: () => void;
    hasRole: (role: Role) => boolean;
};

export const useAuthStore = create<AuthState>((set, get) => ({
    user: null,
    isAuthenticated: !!tokenManager.getAccessToken(),

    setSession: ({ user, accessToken, refreshToken }) => {
        tokenManager.setAccessToken(accessToken);
        tokenManager.setRefreshToken(refreshToken);

        set({
            user,
            isAuthenticated: true,
        });
    },

    logout: () => {
        tokenManager.clear();
        set({
            user: null,
            isAuthenticated: false,
        });
    },

    hasRole: (role) => {
        return get().user?.roles.includes(role) ?? false;
    },
}));