import { createContext, useContext, useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../api/client.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    async function restoreSession() {
      const stored = await AsyncStorage.getItem("assignment_user");
      setUser(stored ? JSON.parse(stored) : null);
      setInitializing(false);
    }

    restoreSession();
  }, []);

  async function login(email, password) {
    const data = await api("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password })
    });

    await AsyncStorage.setItem("assignment_token", data.token);
    await AsyncStorage.setItem("assignment_user", JSON.stringify(data.user));
    setUser(data.user);
  }

  async function register(name, email, password) {
    const data = await api("/auth/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password })
    });

    await AsyncStorage.setItem("assignment_token", data.token);
    await AsyncStorage.setItem("assignment_user", JSON.stringify(data.user));
    setUser(data.user);
  }

  async function logout() {
    await AsyncStorage.multiRemove(["assignment_token", "assignment_user"]);
    setUser(null);
  }

  const value = useMemo(() => ({ user, initializing, login, register, logout }), [initializing, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}

