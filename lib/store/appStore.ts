import { create } from "zustand";

import type { UserRole } from "@/types/api";

type AuthUser = {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
};

type AppState = {
  authUser: AuthUser | null;
  setAuthUser: (user: AuthUser | null) => void;
};

export const useAppStore = create<AppState>((set) => ({
  authUser: null,
  setAuthUser: (authUser) => {
    set({ authUser });
  },
}));
