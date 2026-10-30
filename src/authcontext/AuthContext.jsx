
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import axios from "axios";

const AuthContext = createContext(null);

const API_BASE = "http://localhost:8080/api";

// Handle common API response shapes consistently.
function unwrapResponse(responseData) {
  let result = responseData;

  // Unwrap { data: ... } responses.
  while (
    result &&
    typeof result === "object" &&
    !Array.isArray(result) &&
    result.data !== undefined
  ) {
    result = result.data;
  }

  // Handle { user: ... } responses.
  if (result?.user && typeof result.user === "object") {
    return result.user;
  }

  return result;
}

function extractAccessToken(responseData) {
  return (
    responseData?.data?.access_token ??
    responseData?.access_token ??
    null
  );
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [loading, setLoading] = useState(true);

  async function Me(token) {
    const response = await fetch(`${API_BASE}/me`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data?.error?.message ||
        data?.message ||
        "Failed to get current user"
      );
    }

    const currentUser = unwrapResponse(data);

    console.log("Normalized current user:", currentUser);

    return currentUser;
  }

  async function login(email, password) {
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data?.error?.message ||
        data?.message ||
        "Login failed"
      );
    }

    const token = extractAccessToken(data);

    if (!token) {
      console.error("Login response:", data);
      throw new Error("Login succeeded, but no access token was found.");
    }

    setAccessToken(token);

    const currentUser = await Me(token);
    setUser(currentUser);

    console.log("User stored in AuthContext:", currentUser);

    return {
      ...data,
      user: currentUser,
    };
  }

  async function refreshSession() {
    const response = await axios.post(
      `${API_BASE}/auth/refresh`,
      {},
      { withCredentials: true }
    );

    const token = extractAccessToken(response.data);

    if (!token) {
      console.error("Refresh response:", response.data);
      throw new Error("No access token returned from refresh endpoint.");
    }

    setAccessToken(token);

    const currentUser = await Me(token);
    setUser(currentUser);

    return currentUser;
  }

  async function logout() {
    try {
      await fetch(`${API_BASE}/auth/logout`, {
        method: "POST",
        credentials: "include",
        headers: accessToken
          ? { Authorization: `Bearer ${accessToken}` }
          : {},
      });
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setUser(null);
      setAccessToken(null);
    }
  }

  useEffect(() => {
    let active = true;

    async function initializeAuth() {
      try {
        await refreshSession();
      } catch (error) {
        console.log("Session restoration failed:", error.message);
        if (active) {
          setUser(null);
          setAccessToken(null);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    initializeAuth();

    return () => {
      active = false;
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        loading,
        login,
        logout,
        Me,
        refreshSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
