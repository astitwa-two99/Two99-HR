import { create } from "zustand";
import type { Role } from "../types";

interface UserSession {
  email: string;
  role: Role;
}

interface AuthState {
  user: UserSession | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

const roleByEmail: Record<string, Role> = {
  "admin@two99.com": "ADMIN",
  "hr@two99.com": "HR_MANAGER",
  "manager@two99.com": "MANAGER",
  "employee@two99.com": "EMPLOYEE"
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  login: (email, password) => {
    if (!password) return false;
    const role = roleByEmail[email.toLowerCase()] ?? "EMPLOYEE";
    set({ user: { email, role } });
    return true;
  },
  logout: () => set({ user: null })
}));
