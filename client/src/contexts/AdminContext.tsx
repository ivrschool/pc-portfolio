import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { apiRequest } from "@/lib/queryClient";

interface AdminContextType {
  isAdmin: boolean;
  isEditMode: boolean;
  login: (password: string) => Promise<boolean>;
  logout: () => void;
  toggleEditMode: () => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(() => {
    // Check if admin is already logged in
    const adminStatus = localStorage.getItem("adminLoggedIn");
    if (adminStatus === "true") {
      setIsAdmin(true);
    }
  }, []);

  const login = async (password: string): Promise<boolean> => {
    try {
      const response = await apiRequest("/api/admin/login", "POST", { password }) as { success: boolean };
      if (response.success) {
        setIsAdmin(true);
        localStorage.setItem("adminLoggedIn", "true");
        return true;
      }
      return false;
    } catch (error) {
      return false;
    }
  };

  const logout = () => {
    setIsAdmin(false);
    setIsEditMode(false);
    localStorage.removeItem("adminLoggedIn");
  };

  const toggleEditMode = () => {
    if (isAdmin) {
      setIsEditMode(!isEditMode);
    }
  };

  return (
    <AdminContext.Provider value={{
      isAdmin,
      isEditMode,
      login,
      logout,
      toggleEditMode
    }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error("useAdmin must be used within an AdminProvider");
  }
  return context;
}