import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuthStore } from "../../store/authStore";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  rememberMe: z.boolean().optional()
});

type LoginValues = z.infer<typeof loginSchema>;

export function LoginPage() {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { rememberMe: false }
  });

  const onSubmit = (values: LoginValues) => {
    const ok = login(values.email, values.password);
    if (!ok) {
      toast.error("Invalid credentials");
      return;
    }
    toast.success("Welcome to Two99");
    navigate("/dashboard");
  };

  return (
    <div className="grid min-h-screen place-items-center bg-background p-6">
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md space-y-4 rounded-xl border border-border bg-card p-6">
        <h1 className="font-heading text-3xl font-bold text-accent">Two99</h1>
        <p className="text-sm text-slate-300">Complete HR software for modern teams</p>
        <input className="w-full rounded-md bg-secondary p-3" placeholder="Email" {...register("email")} />
        {errors.email && <p className="text-xs text-red-400">{errors.email.message}</p>}
        <input type="password" className="w-full rounded-md bg-secondary p-3" placeholder="Password" {...register("password")} />
        {errors.password && <p className="text-xs text-red-400">{errors.password.message}</p>}
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" {...register("rememberMe")} /> Remember me
        </label>
        <button disabled={isSubmitting} className="w-full rounded-md bg-accent p-3 font-semibold">Login</button>
      </form>
    </div>
  );
}
