import type { PropsWithChildren } from "react";
import { Toaster } from "sonner";
import { LoadingOverlay } from "../../components/common/LoadingOverlay";
import { useTheme } from "../../shared/hooks/useTheme";

export function AppProviders({ children }: PropsWithChildren) {
    useTheme();

    return (
        <>
            {children}
            <LoadingOverlay />
            <Toaster richColors position="top-right" />
        </>
    );
}