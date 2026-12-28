import { useCallback, useEffect, useState } from "react";
import { AuthContext } from "./authContext";
import {
  tokenStorageKey,
  userStorageKey,
  refreshTokenStorageKey,
} from "../utils/authStorage";
import { logoutUser } from "../api/authApi";

const read = (key, fallback = "") => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const readToken = () => {
  try {
    return localStorage.getItem(tokenStorageKey) || "";
  } catch {
    return "";
  }
};

const extractSession = (data, fallback = {}) => {
  const rawUser = data?.user || fallback || {};
  return {
    token: data?.accessToken || data?.token || "",
    refreshToken: data?.refreshToken || "",
    user: {
      id:
        rawUser.userId ?? rawUser.id ?? fallback.userId ?? fallback.id ?? null,
      userId:
        rawUser.userId ?? rawUser.id ?? fallback.userId ?? fallback.id ?? null,
      fullName: rawUser.fullName || fallback.fullName || "",
      email: rawUser.email || fallback.email || "",
      phone: rawUser.phone || fallback.phone || "",
      profileImage: rawUser.profileImage || "",
      role: rawUser.role || data?.role || "USER",
    },
  };
};

function AuthProvider({ children }) {
  const [user, setUser] = useState(() => read(userStorageKey, null));
  const [token, setToken] = useState(readToken);
  const [logoutMessage, setLogoutMessage] = useState("");

  useEffect(() => {
    if (user) localStorage.setItem(userStorageKey, JSON.stringify(user));
    else localStorage.removeItem(userStorageKey);
  }, [user]);

  useEffect(() => {
    if (token) localStorage.setItem(tokenStorageKey, token);
    else localStorage.removeItem(tokenStorageKey);
  }, [token]);

  const setSession = (data, fallback = {}) => {
    const session = extractSession(data, fallback);
    setUser(session.user);
    setToken(session.token);
    setLogoutMessage("");
    if (session.refreshToken) {
      localStorage.setItem(refreshTokenStorageKey, session.refreshToken);
    }
    return session.user;
  };

  const logout = async () => {
    await logoutUser();
    setUser(null);
    setToken("");
    localStorage.removeItem(refreshTokenStorageKey);
    setLogoutMessage("Logged out successfully.");
  };

  const clearLogoutMessage = useCallback(() => {
    setLogoutMessage("");
  }, []);

  const value = {
    user,
    token,
    isAuthenticated: Boolean(token),
    logoutMessage,
    clearLogoutMessage,
    setSession,
    logout,
    setUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthProvider;
