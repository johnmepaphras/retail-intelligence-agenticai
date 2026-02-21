import React, { createContext, useContext, useState, useCallback } from "react";

export type UserRole = "store_manager" | "asm" | "rsm" | "category_manager" | "hq";

export interface Persona {
  id: UserRole;
  name: string;
  role: string;
  roleLabel: string;
  initials: string;
  scopeLabel: string;
  scopeDetail: string;
  greeting: string;
  icon: string; // lucide icon name
  storeCount?: number;
}

export const PERSONAS: Record<UserRole, Persona> = {
  store_manager: {
    id: "store_manager",
    name: "Rajesh Kumar",
    role: "Store Manager",
    roleLabel: "Store Manager — Coimbatore Saibaba Colony",
    initials: "RK",
    scopeLabel: "Saibaba Colony Store",
    scopeDetail: "Your store | Today's data as of 8:45 AM",
    greeting: "Good morning, Rajesh",
    icon: "Store",
  },
  asm: {
    id: "asm",
    name: "Priya Sharma",
    role: "Area Sales Manager",
    roleLabel: "ASM — Coimbatore Cluster",
    initials: "PS",
    scopeLabel: "Priya Sharma — 8 Stores",
    scopeDetail: "Your cluster | 8 stores across Coimbatore",
    greeting: "Good morning, Priya",
    icon: "Users",
    storeCount: 8,
  },
  rsm: {
    id: "rsm",
    name: "Vikram Patel",
    role: "Regional Sales Manager",
    roleLabel: "RSM — Tamil Nadu Region",
    initials: "VP",
    scopeLabel: "Tamil Nadu — 42 Stores",
    scopeDetail: "Your region | 42 stores across Tamil Nadu",
    greeting: "Good morning, Vikram",
    icon: "Map",
    storeCount: 42,
  },
  category_manager: {
    id: "category_manager",
    name: "Anita Desai",
    role: "Category Manager",
    roleLabel: "Category Manager — Mobile & Accessories",
    initials: "AD",
    scopeLabel: "All Stores — Mobile Focus",
    scopeDetail: "All stores | Mobile & Accessories category",
    greeting: "Good morning, Anita",
    icon: "LayoutGrid",
  },
  hq: {
    id: "hq",
    name: "Suresh Menon",
    role: "Head of Operations",
    roleLabel: "HQ — National Operations",
    initials: "SM",
    scopeLabel: "National View — All Stores",
    scopeDetail: "All regions | 156 stores nationwide",
    greeting: "Good morning, Suresh",
    icon: "Building2",
    storeCount: 156,
  },
};

interface AuthContextType {
  isAuthenticated: boolean;
  currentPersona: Persona | null;
  showRoleConfirmation: boolean;
  login: (role: UserRole) => void;
  logout: () => void;
  dismissRoleConfirmation: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentPersona, setCurrentPersona] = useState<Persona | null>(null);
  const [showRoleConfirmation, setShowRoleConfirmation] = useState(false);

  const login = useCallback((role: UserRole) => {
    const persona = PERSONAS[role];
    setCurrentPersona(persona);
    setShowRoleConfirmation(true);
    setIsAuthenticated(true);

    // Auto-dismiss after 2.5 seconds
    setTimeout(() => {
      setShowRoleConfirmation(false);
    }, 2500);
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setCurrentPersona(null);
    setShowRoleConfirmation(false);
  }, []);

  const dismissRoleConfirmation = useCallback(() => {
    setShowRoleConfirmation(false);
  }, []);

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, currentPersona, showRoleConfirmation, login, logout, dismissRoleConfirmation }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};