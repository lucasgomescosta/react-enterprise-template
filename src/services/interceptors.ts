import axios from "axios";
import { toast } from "sonner";
import { api } from "./api";
import { tokenManager } from "../features/auth/utils/token";
import { authService } from "../features/auth/services/authService";
import { useAuthStore } from "../features/auth/store/authStore";
import { useLoadingStore } from "../shared/store/loadingStore";

let isRefreshing = false;
let failedQueue: Array<{
    resolve: (token: string) => void;
    reject: (error: unknown) => void;
}> = [];

function processQueue(error: unknown, token: string | null = null) {
    failedQueue.forEach((promise) => {
        if (error) {
            promise.reject(error);
        } else if (token) {
            promise.resolve(token);
        }
    });

    failedQueue = [];
}

export function setupInterceptors() {
    api.interceptors.request.use((config) => {
        useLoadingStore.getState().show();

        const token = tokenManager.getAccessToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    });

    api.interceptors.response.use(
        (response) => {
            useLoadingStore.getState().hide();
            return response;
        },
        async (error) => {
            useLoadingStore.getState().hide();

            const originalRequest = error.config;

            if (
                axios.isAxiosError(error) &&
                error.response?.status === 401 &&
                !originalRequest._retry
            ) {
                const refreshToken = tokenManager.getRefreshToken();

                if (!refreshToken) {
                    useAuthStore.getState().logout();
                    toast.error("Sessão expirada. Faça login novamente.");
                    return Promise.reject(error);
                }

                if (isRefreshing) {
                    return new Promise((resolve, reject) => {
                        failedQueue.push({
                            resolve: (token: string) => {
                                originalRequest.headers.Authorization = `Bearer ${token}`;
                                resolve(api(originalRequest));
                            },
                            reject,
                        });
                    });
                }

                originalRequest._retry = true;
                isRefreshing = true;

                try {
                    const refreshed = await authService.refreshToken(refreshToken);

                    tokenManager.setAccessToken(refreshed.accessToken);
                    tokenManager.setRefreshToken(refreshed.refreshToken);

                    processQueue(null, refreshed.accessToken);

                    originalRequest.headers.Authorization = `Bearer ${refreshed.accessToken}`;
                    return api(originalRequest);
                } catch (refreshError) {
                    processQueue(refreshError, null);
                    useAuthStore.getState().logout();
                    toast.error("Sessão expirada. Faça login novamente.");
                    return Promise.reject(refreshError);
                } finally {
                    isRefreshing = false;
                }
            }

            if (axios.isAxiosError(error)) {
                const message =
                    (error.response?.data as { message?: string } | undefined)?.message ||
                    "Erro na requisição.";
                toast.error(message);
            } else {
                toast.error("Erro inesperado.");
            }

            return Promise.reject(error);
        }
    );
}