import { createContext, useContext, useState } from "react";
import api from "../api/axios";

// Create authentication context
const AuthContext = createContext();

// Authentication provider
export const AuthProvider = ({ children }) => {
  // Get saved user and token
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem("token");
  });

  // Login function
  const login = async (email, password) => {
    const response = await api.post("/login", {
      email,
      password,
    });
    console.log("Login successfully");

    const { token, user } = response.data;

    // Save token and user
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    setToken(token);
    setUser(user);

    return response.data;
  };

  // Register function
  const register = async (name, email, password, password_confirmation) => {
    const response = await api.post("/register", {
      name,
      email,
      password,
      password_confirmation,
    });

    return response.data;
  };

  // Logout function
  const logout = async () => {
    try {
      await api.post("/logout");
      console.log("Log out successfully")
    } finally {
      // Clear local authentication data 
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      setToken(null);
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        register,
        logout,
        isAuthenticated: Boolean(token && user),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook
export const useAuth = () => {
  return useContext(AuthContext);
};
