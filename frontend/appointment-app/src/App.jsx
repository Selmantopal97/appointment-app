"use client"

import { Routes, Route, Navigate } from "react-router-dom"
import Navigation from "./components/Navigation"
import HomePage from "./pages/HomePage"
import NewAppointment from "./pages/NewAppointment"
import AppointmentHistory from "./pages/AppointmentHistory"
import Profile from "./pages/Profile"
import Login from "./pages/Login"
import Register from "./pages/Register"
import AdminAppointments from "./pages/AdminAppointments"
import ProtectedRoute from "./components/ProtectedRoute"
import { useAuth } from "./context/AuthContext"

function App() {
  const { isAuthenticated } = useAuth()

  return (
    <div className="min-h-screen bg-background">
      {isAuthenticated && <Navigation />}
      <main className="container mx-auto px-4 py-8">
        <Routes>
          {/* 🔓 Giriş yapılmamış alanlar */}
          <Route path="/auth/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* 🔒 Giriş yapılmış kullanıcılar */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <HomePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          {/* Normal kullanıcı alanları */}
          <Route
            path="/appointments"
            element={
              <ProtectedRoute>
                <AppointmentHistory />
              </ProtectedRoute>
            }
          />
          <Route
            path="/appointments/new-appointment"
            element={
              <ProtectedRoute>
                <NewAppointment />
              </ProtectedRoute>
            }
          />

          {/* Admin özel alan */}
          <Route
            path="/admin-appointments"
            element={
              <ProtectedRoute requireRole="admin">
                <AdminAppointments />
              </ProtectedRoute>
            }
          />

          {/* Default yönlendirme */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
