import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Taskform from "./pages/TaskForm";
import Tasks from "./pages/Tasks";
import Search from "./pages/Search";

function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Login */}
      <Route
        path="/login"
        element={isAuthenticated ? <Navigate to="/dashboard" /> : <Login />}
      />

      {/* Register */}
      <Route
        path="/register"
        element={isAuthenticated ? <Navigate to="/dashboard" /> : <Register />}
      />

      {/* Dashboard */}
      <Route
        path="/dashboard"
        element={isAuthenticated ? <Dashboard /> : <Navigate to="/" />}
      />

      {/* Tasks */}
      <Route
        path="/task"
        element={isAuthenticated ? <Tasks /> : <Navigate to="/" />}
      />

      {/* TaskForm */}
      <Route
        path="/taskform"
        element={isAuthenticated ? <Taskform /> : <Navigate to="/" />}
      />

      {/* Search */}
      <Route
        path="/search"
        element={isAuthenticated ? <Search /> : <Navigate to="/" />}
      />

      {/* Profile */}
      <Route
        path="/profile"
        element={isAuthenticated ? <Profile /> : <Navigate to="/" />}
      />

      {/* Invalid routes */}
      {/* <Route path="*" element={<Navigate to="/" replace />} /> */}
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
