import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { loginUser, registerUser, setToken } from "../services/api";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setTokenState] = useState(null);
  const [guest, setGuest] = useState(false);
  const [ready, setReady] = useState(false);

  // Restore saved session
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem("technest-session");
        if (raw) {
          const s = JSON.parse(raw);
          setToken(s.token);
          setTokenState(s.token);
          setUser(s.user);
        }
      } catch (e) {}
      setReady(true);
    })();
  }, []);

  const persist = async (t, u) => {
    setToken(t);
    setTokenState(t);
    setUser(u);
    await AsyncStorage.setItem(
      "technest-session",
      JSON.stringify({ token: t, user: u }),
    );
  };

  const login = async (email, password) => {
    const data = await loginUser({ email, password });
    await persist(data.token, data.user);
  };

  const register = async (name, email, password) => {
    await registerUser({ name, email, password });
    await login(email, password);
  };

  const logout = async () => {
    setToken(null);
    setTokenState(null);
    setUser(null);
    setGuest(false);
    await AsyncStorage.removeItem("technest-session");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        guest,
        ready,
        login,
        register,
        logout,
        continueAsGuest: () => setGuest(true),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
