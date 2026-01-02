import React from "react";
import { AuthProvider } from "./context/AuthContext";
import { useAuth } from "./hooks/useAuth";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

const AppContent = () => {
  const { isAuthenticated, login } = useAuth();

  return isAuthenticated ? <Dashboard /> : <Login onLogin={login} />;
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
