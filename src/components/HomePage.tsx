import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { APP_NAME } from "./constants";
import { api } from "../lib/axios";
import { useAuthStore } from "../store/useAppStore";

type LoginSnapshot = {
  accessToken: string;
  role?: string;
  message?: string;
};

export function HomePage() {
  const navigate = useNavigate();
  const { accessToken, role, message, clearAuth } = useAuthStore();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["login-resource"],
    queryFn: async () => {
      const response = await api.get<LoginSnapshot>("/login/1");
      return response.data;
    },
    enabled: Boolean(accessToken),
  });

  const handleLogout = () => {
    clearAuth();
    navigate("/login", { replace: true });
  };

  return (
    <main className="dashboard-layout">
      <section className="dashboard-card">
        <div className="dashboard-header">
          <h1>{APP_NAME} Dashboard</h1>
          <button type="button" onClick={handleLogout}>
            Logout
          </button>
        </div>

        <p>
          <strong>Token:</strong> {accessToken ? "Da luu trong Zustand persist" : "Chua co"}
        </p>
        <p>
          <strong>Role:</strong> {role || "N/A"}
        </p>
        <p>
          <strong>Message:</strong> {message || "N/A"}
        </p>

        <div>
          <h2>React Query + Axios (GET /login/1)</h2>
          {isLoading && <p>Dang tai du lieu...</p>}
          {isError && <p className="form-error">Khong tai duoc resource /login/1</p>}
          {data && (
            <pre className="json-box">{JSON.stringify(data, null, 2)}</pre>
          )}
        </div>
      </section>
    </main>
  );
}
