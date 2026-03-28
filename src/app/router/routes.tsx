import { createBrowserRouter } from "react-router-dom";
import { LoginPage } from "../../features/auth/pages/LoginPage";
import { DashboardPage } from "../../features/dashboard/pages/DashboardPage";
import { UsuarioListPage } from "../../features/usuarios/pages/UsuarioListPage";
import { PrivateRoute } from "./PrivateRoute";

export const router = createBrowserRouter([
    {
        path: "/login",
        element: <LoginPage />,
    },
    {
        element: <PrivateRoute />,
        children: [
            { path: "/", element: <DashboardPage /> },
        ],
    },
    {
        element: <PrivateRoute allowedRoles={["ADMIN"]} />,
        children: [
            { path: "/usuarios", element: <UsuarioListPage /> },
        ],
    },
]);