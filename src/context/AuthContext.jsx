
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";

import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = async () => {
    try {
      const response = await api.get("/auth/me");

      setUser(response.data.user);

      return response.data.user;

    } catch (error) {
      setUser(null);
      return null;

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  const value = useMemo(() => ({
    user,
    setUser,
    loading,
    refreshUser,

    isAdmin: user?.role === "admin",

    isMember: user?.role === "member"

  }), [user, loading]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}
