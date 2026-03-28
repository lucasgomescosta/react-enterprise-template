import { create } from "zustand";

type LoadingState = {
    activeRequests: number;
    show: () => void;
    hide: () => void;
    isLoading: boolean;
};

export const useLoadingStore = create<LoadingState>((set, get) => ({
    activeRequests: 0,
    isLoading: false,

    show: () => {
        const next = get().activeRequests + 1;
        set({ activeRequests: next, isLoading: next > 0 });
    },

    hide: () => {
        const next = Math.max(0, get().activeRequests - 1);
        set({ activeRequests: next, isLoading: next > 0 });
    },
}));