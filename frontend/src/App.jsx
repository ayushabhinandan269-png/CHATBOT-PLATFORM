import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Projects from "./pages/Projects";
import Chat from "./pages/Chat";

/*  Auth helper */
const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};

export default function App() {
  return (
      <div className="min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-200">
    <Routes>
      {/*  Public Routes */}
      <Route
        path="/login"
        element={
          isAuthenticated() ? (
            <Navigate to="/projects" replace />
          ) : (
            <Login />
          )
        }
      />

      <Route
        path="/register"
        element={
          isAuthenticated() ? (
            <Navigate to="/projects" replace />
          ) : (
            <Register />
          )
        }
      />

      {/*  Protected Routes */}
      <Route
        path="/projects"
        element={
          isAuthenticated() ? (
            <Projects />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      <Route
        path="/chat/:projectId"
        element={
          isAuthenticated() ? (
            <Chat />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      {/*  Default Fallback */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
    </div>
  );
}







