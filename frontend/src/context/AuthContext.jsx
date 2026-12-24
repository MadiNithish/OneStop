import { createContext, useEffect, useMemo, useState } from "react";
import { loginUser, getUserProfile, registerUser } from "../services/authService";
export const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(Boolean(localStorage.getItem("token")));
  useEffect(() => {
    let active = true;
    const restore = async () => {
      if (!localStorage.getItem("token")) { setIsLoading(false); return; }
      try { const data = await getUserProfile(); if (active) setUser(data.user); }
      catch { localStorage.removeItem("token"); if (active) setUser(null); }
      finally { if (active) setIsLoading(false); }
    };
    restore();
    return () => { active = false; };
  }, []);
  const value = useMemo(() => ({
    user, isLoading, isAuthenticated: Boolean(user),
    register: registerUser,
    login: async (data) => { const result = await loginUser(data); localStorage.setItem("token", result.token); setUser(result.user); return result; },
    logout: () => { localStorage.removeItem("token"); setUser(null); },
    refreshUser: async () => { const result = await getUserProfile(); setUser(result.user); return result.user; },
  }), [user, isLoading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
