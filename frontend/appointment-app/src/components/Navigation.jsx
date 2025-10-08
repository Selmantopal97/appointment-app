"use client"

import { useLocation, useNavigate } from "react-router-dom"
import { Button } from "./ui/button"
import { Calendar, History, Home, User, LogOut } from "lucide-react"
import { useAuth } from "../context/AuthContext"

function Navigation() {
  const location = useLocation()   // Şu anki path’i almak için
  const navigate = useNavigate()   // Sayfa yönlendirmesi için
  const { logout } = useAuth()

  const navItems = [
    { path: "/", label: "Ana Sayfa", icon: Home },
    { path: "appointments/new-appointment", label: "Yeni Randevu", icon: Calendar },
    { path: "/appointments", label: "Randevu Geçmişi", icon: History },
    { path: "/profile", label: "Profil", icon: User },
  ]

  return (
    <nav className="bg-card border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Sol taraf: logo ve menü */}
          <div className="flex items-center space-x-8">
            <h1 className="text-xl font-bold text-primary">Randevu App</h1>
            <div className="flex space-x-4">
              {navItems.map(({ path, label, icon: Icon }) => (
                <Button
                  key={path}
                  variant={location.pathname === path ? "default" : "ghost"} // Aktif sayfa vurgusu
                  className="flex items-center space-x-2"
                  onClick={() => navigate(path)} // navigate ile yönlendirme
                >
                  <Icon size={16} />
                  <span>{label}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Sağ taraf: çıkış */}
          <Button
            variant="outline"
            onClick={logout}
            className="flex items-center space-x-2 bg-transparent"
          >
            <LogOut size={16} />
            <span>Çıkış Yap</span>
          </Button>
        </div>
      </div>
    </nav>
  )
}

export default Navigation
