import axios from "axios";
import { AppError } from "./AppError";

export function handleApiError(error: unknown): never {
    if (axios.isAxiosError(error)) {
        const status = error.response?.status;
        const data = error.response?.data as
            | { message?: string; details?: unknown }
            | undefined;

        throw new AppError(
            data?.message || "Erro ao comunicar com a API.",
            status,
            data?.details
        );
    }

    throw new AppError("Erro inesperado.");
}