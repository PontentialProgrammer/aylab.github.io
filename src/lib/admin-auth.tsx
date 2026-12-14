"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

interface AdminAuthContextType {
  isAuthenticated: boolean;
  login: (password: string) => boolean;
  logout: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextType>({
  isAuthenticated: false,
  login: () => false,
  logout: () => {},
});

const DEFAULT_SECRET = "aylab2026"; // Fallback development secret

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [loaded, setLoaded] = useState<boolean>(false);

  useEffect(() => {
    const authStatus = localStorage.getItem("aylab_admin_auth");
    if (authStatus === "true") {
      setIsAuthenticated(true);
    }
    setLoaded(true);
  }, []);

  const login = (password: string) => {
    const correctPassword =
      process.env.NEXT_PUBLIC_ADMIN_PASSWORD || DEFAULT_SECRET;
    if (password === correctPassword) {
      localStorage.setItem("aylab_admin_auth", "true");
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem("aylab_admin_auth");
    setIsAuthenticated(false);
  };

  if (!loaded) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#4A6741] border-t-transparent" />
      </div>
    );
  }

  return (
    <AdminAuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  return useContext(AdminAuthContext);
}
