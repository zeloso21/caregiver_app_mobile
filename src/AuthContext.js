import React, { createContext, useContext, useEffect, useState } from "react";
import { storage } from "./storage";
import { api } from "./api";

const TOKEN_KEY = "caregiver_app_token";
const NAME_KEY = "caregiver_app_name";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [name, setName] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const savedToken = await storage.getItem(TOKEN_KEY);
      const savedName = await storage.getItem(NAME_KEY);
      if (savedToken) {
        setToken(savedToken);
        setName(savedName);
      }
      setLoading(false);
    })();
  }, []);

  const login = async (phone, password) => {
    const res = await api.login(phone, password);
    await storage.setItem(TOKEN_KEY, res.token);
    await storage.setItem(NAME_KEY, res.name || "");
    setToken(res.token);
    setName(res.name || "");
  };

  const signup = async (phone, password, name_) => {
    const res = await api.signup(phone, password, name_);
    await storage.setItem(TOKEN_KEY, res.token);
    await storage.setItem(NAME_KEY, name_);
    setToken(res.token);
    setName(name_);
  };

  const logout = async () => {
    await storage.removeItem(TOKEN_KEY);
    await storage.removeItem(NAME_KEY);
    setToken(null);
    setName(null);
  };

  return (
    <AuthContext.Provider value={{ token, name, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
