import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../features/auth/hooks/useAuth";
import type { Role } from "../../features/auth/types/auth.types";

type Props = {
    allowedRoles?: Role[];
};

export function PrivateRoute({ allowedRoles }: Props) {
    const { isAuthenticated, user } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (
        allowedRoles &&
        allowedRoles.length > 0 &&
        !allowedRoles.some((role) => user?.roles.includes(role))
    ) {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
}