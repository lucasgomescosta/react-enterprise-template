import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { authService } from "../services/authService";
import { useAuth } from "../hooks/useAuth";
import { toast } from "sonner";

const loginSchema = z.object({
    username: z.string().min(1, "Usuário é obrigatório"),
    password: z.string().min(1, "Senha é obrigatória"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export function LoginPage() {
    const navigate = useNavigate();
    const { setSession } = useAuth();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    async function onSubmit(data: LoginFormData) {
        const response = await authService.login(data);

        setSession({
            user: response.user,
            accessToken: response.accessToken,
            refreshToken: response.refreshToken,
        });

        toast.success("Login realizado com sucesso.");
        navigate("/");
    }

    return (
        <div className="grid min-h-screen place-items-center bg-slate-100 px-4 dark:bg-slate-950">
            <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl dark:bg-slate-900">
                <h1 className="mb-2 text-2xl font-bold">Entrar no sistema</h1>
                <p className="mb-6 text-sm text-slate-500 dark:text-slate-400">
                    Template enterprise com React + Spring Boot JWT
                </p>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="mb-1 block text-sm font-medium">Usuário</label>
                        <input
                            {...register("username")}
                            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-slate-400 dark:border-slate-700 dark:bg-slate-800"
                        />
                        {errors.username && (
                            <span className="mt-1 block text-sm text-red-500">
                                {errors.username.message}
                            </span>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium">Senha</label>
                        <input
                            type="password"
                            {...register("password")}
                            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-slate-400 dark:border-slate-700 dark:bg-slate-800"
                        />
                        {errors.password && (
                            <span className="mt-1 block text-sm text-red-500">
                                {errors.password.message}
                            </span>
                        )}
                    </div>

                    <button
                        disabled={isSubmitting}
                        className="w-full rounded-xl bg-slate-900 px-4 py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-60 dark:bg-slate-100 dark:text-slate-900"
                    >
                        {isSubmitting ? "Entrando..." : "Entrar"}
                    </button>
                </form>
            </div>
        </div>
    );
}