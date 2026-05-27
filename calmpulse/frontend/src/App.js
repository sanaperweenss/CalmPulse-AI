import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './hooks/useAuth';
import Starfield from './components/Starfield';
import Forest from './components/Forest';
import MoonCloud from './components/MoonCloud';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Diary from './pages/Diary';
import Chat from './pages/Chat';
import Analytics from './pages/Analytics';
import Toolkit from './pages/Toolkit';
import Privacy from './pages/Privacy';

function ProtectedRoute({ children }) {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" replace />;
}

function AppRoutes() {
  const { token } = useAuth();
  return (
    <>
      <Starfield />
      <MoonCloud />
      <Forest />
      {token && <Navbar />}
      <div style={{ position: 'relative', zIndex: 10, minHeight: '100vh' }}>
        <Routes>
          <Route path="/" element={token ? <Navigate to="/diary" replace /> : <Landing />} />
          <Route path="/login" element={token ? <Navigate to="/diary" replace /> : <Login />} />
          <Route path="/register" element={token ? <Navigate to="/diary" replace /> : <Register />} />
          <Route path="/diary" element={<ProtectedRoute><Diary /></ProtectedRoute>} />
          <Route path="/chat" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
          <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
          <Route path="/toolkit" element={<ProtectedRoute><Toolkit /></ProtectedRoute>} />
          <Route path="/privacy" element={<ProtectedRoute><Privacy /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
