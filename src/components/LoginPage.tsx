import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import { z } from "zod";
import { APP_NAME } from "./constants";
import { api } from "../lib/axios";
import { useAuthStore } from "../store/useAppStore";

const loginSchema = z.object({
  email: z.email("Email khong hop le"),
  password: z.string().min(6, "Mat khau toi thieu 6 ky tu"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

type LoginResponse = {
  accessToken: string;
  role?: string;
  message?: string;
};

type RedirectState = {
  from?: {
    pathname?: string;
  };
};

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as RedirectState | null;
  const redirectTo = state?.from?.pathname || "/dashboard";
  const setAuth = useAuthStore((store) => store.setAuth);
  const [serverError, setServerError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async () => {
    setServerError("");
    setIsSubmitting(true);

    try {
      const response = await api.get<LoginResponse>("/login/1");

      if (!response.data?.accessToken) {
        throw new Error("Khong lay duoc accessToken tu API");
      }

      setAuth({
        accessToken: response.data.accessToken,
        role: response.data.role ?? "user",
        message: response.data.message ?? "Login success",
      });

      navigate(redirectTo, { replace: true });
    } catch {
      setServerError(
        "Dang nhap that bai. Kiem tra VITE_API_BASE_URL va du lieu /login/1 tren MockAPI."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="auth-layout">
      <section className="auth-card">
        <h1 className="auth-title">{APP_NAME} Login</h1>

        <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" placeholder="you@example.com" {...register("email")} />
          {errors.email?.message && <small className="form-error">{errors.email.message}</small>}

          <label htmlFor="password">Password</label>
          <input id="password" type="password" placeholder="******" {...register("password")} />
          {errors.password?.message && (
            <small className="form-error">{errors.password.message}</small>
          )}

          {serverError && <small className="form-error">{serverError}</small>}

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Dang nhap..." : "Dang nhap"}
          </button>
        </form>
      </section>
    </main>
  );
}
