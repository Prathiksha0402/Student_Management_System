import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { authApi } from "../lib/api";

const TOKEN_KEY = "gradmaze_token";
const USER_KEY = "gradmaze_user";

const AuthContext = createContext(null);

// ─── Mock demo accounts (used when backend is unavailable) ───────────────────
const DEMO_ACCOUNTS = {
  "super@gradmaze.com":  { _id: "u0", name: "Ravi Shankar", email: "super@gradmaze.com", role: "super_admin" },
  "admin@gradmaze.com":  { _id: "u1", name: "Meera Pillai", email: "admin@gradmaze.com", role: "admin" },
  "trainer@gradmaze.com":{ _id: "u2", name: "Priya Nair", email: "trainer@gradmaze.com", role: "trainer" },
  "student@gradmaze.com":{ _id: "u3", name: "Rahul Sharma", email: "student@gradmaze.com", role: "student", studentId: "GM2026001", batch: "MERN Morning Batch" },
};
const DEMO_PASSWORD = "admin123";
const DEMO_TOKEN = "demo_token_gradmaze";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [loading, setLoading] = useState(!!localStorage.getItem(TOKEN_KEY));

  useEffect(() => {
    const init = async () => {
      if (!token) { setLoading(false); return; }

      // If it's a demo token, restore from localStorage directly
      if (token === DEMO_TOKEN) {
        const stored = localStorage.getItem(USER_KEY);
        if (stored) setUser(JSON.parse(stored));
        setLoading(false);
        return;
      }

      try {
        const { data } = await authApi.me();
        setUser(data.user);
        localStorage.setItem(USER_KEY, JSON.stringify(data.user));
      } catch {
        // Try to fall back to demo if the server is down
        const stored = localStorage.getItem(USER_KEY);
        if (stored) {
          setUser(JSON.parse(stored));
        } else {
          localStorage.removeItem(TOKEN_KEY);
          localStorage.removeItem(USER_KEY);
          setToken(null);
          setUser(null);
        }
      } finally {
        setLoading(false);
      }
    };
    init();
  }, [token]);

  const login = useCallback(async (email, password) => {
    // ─── Demo mode: bypass real API ────────────────────────────────────────
    const demoUser = DEMO_ACCOUNTS[email.toLowerCase()];
    if (demoUser && password === DEMO_PASSWORD) {
      localStorage.setItem(TOKEN_KEY, DEMO_TOKEN);
      localStorage.setItem(USER_KEY, JSON.stringify(demoUser));
      setToken(DEMO_TOKEN);
      setUser(demoUser);
      return;
    }

    // ─── Real API ──────────────────────────────────────────────────────────
    try {
      const { data } = await authApi.login(email, password);
      localStorage.setItem(TOKEN_KEY, data.token);
      localStorage.setItem(USER_KEY, JSON.stringify(data.user));
      setToken(data.token);
      setUser(data.user);
    } catch (err) {
      throw err;
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      login,
      logout,
      isAuthenticated: !!user && !!token,
      loading,
    }),
    [user, token, login, logout, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
