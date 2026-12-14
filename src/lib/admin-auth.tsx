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

  useEffect(() => {
    try {
      const authStatus = localStorage.getItem("aylab_admin_auth");
      if (authStatus === "true") {
        setIsAuthenticated(true);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const login = (password: string) => {
    const correctPassword =
      process.env.NEXT_PUBLIC_ADMIN_PASSWORD || DEFAULT_SECRET;
    if (password === correctPassword) {
      try {
        localStorage.setItem("aylab_admin_auth", "true");
      } catch {
        // ignore
      }
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    try {
      localStorage.removeItem("aylab_admin_auth");
    } catch {
      // ignore
    }
    setIsAuthenticated(false);
  };

  return (
    <AdminAuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  return useContext(AdminAuthContext);
}
