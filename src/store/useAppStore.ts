import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type AuthPayload = {
  accessToken: string;
  role: string;
  message: string;
};

type AuthState = {
  accessToken: string | null;
  role: string | null;
  message: string | null;
  setAuth: (payload: AuthPayload) => void;
  clearAuth: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      role: null,
      message: null,
      setAuth: ({ accessToken, role, message }) => {
        set({ accessToken, role, message });
      },
      clearAuth: () => {
        set({ accessToken: null, role: null, message: null });
      },
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        accessToken: state.accessToken,
        role: state.role,
        message: state.message,
      }),
    }
  )
);
