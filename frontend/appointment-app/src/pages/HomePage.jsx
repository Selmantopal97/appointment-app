"use client"

import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { Button } from "../components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card"
import { Badge } from "../components/ui/badge"
import { Calendar, Clock, Plus, History, User, CheckCircle, AlertCircle, TrendingUp } from "lucide-react"
import { useAuth } from "../context/AuthContext"
import { useAppointment } from "../context/AppointmentContext"

function HomePage() {
  const { user } = useAuth()
  const { appointments, loadingAppointments, fetchAppointments } = useAppointment()
  const [currentTime, setCurrentTime] = useState(new Date())

  // İstatistikler
  const stats = [
    {
      title: "Toplam Randevu",
      value: appointments.length,
      icon: Calendar,
      color: "text-blue-600",
    },
    {
      title: "Bu Ay",
      value: appointments.filter(a => new Date(a.appointment_date).getMonth() === new Date().getMonth()).length,
      icon: TrendingUp,
      color: "text-green-600",
    },
    {
      title: "Tamamlanan",
      value: appointments.filter(a => a.status === "completed").length,
      icon: CheckCircle,
      color: "text-emerald-600",
    },
    {
      title: "Bekleyen",
      value: appointments.filter(a => a.status === "pending").length,
      icon: AlertCircle,
      color: "text-orange-600",
    },
  ]

  useEffect(() => {
    fetchAppointments()
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  // Tarih formatlama
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("tr-TR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
  }

  // Durum rozetleri
  const getStatusBadge = (status) => {
    switch (status) {
      case "confirmed":
      case "completed":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Tamamlandı</Badge>
      case "pending":
        return (
          <Badge variant="outline" className="border-orange-300 text-orange-700">
            Bekliyor
          </Badge>
        )
      default:
        return <Badge variant="secondary">Bilinmiyor</Badge>
    }
  }

  // Yaklaşan randevular: bugünden sonraki randevular
  const upcomingAppointments = appointments
    .filter(a => new Date(a.appointment_date) >= new Date())
    .sort((a, b) => new Date(a.appointment_date) - new Date(b.appointment_date))

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Hoş Geldiniz!</h1>
            <p className="text-blue-100 text-lg">{user?.email && `Merhaba, ${user.email.split("@")[0]}`}</p>
            <p className="text-blue-200 mt-1">
              {currentTime.toLocaleDateString("tr-TR", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}{" "}
              -{" "}
              {currentTime.toLocaleTimeString("tr-TR", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>
          <div className="hidden md:block">
            <Calendar className="w-16 h-16 text-blue-200" />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link to="appointments/new-appointment">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="bg-blue-100 p-3 rounded-full">
                  <Plus className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Yeni Randevu Al</h3>
                  <p className="text-muted-foreground">Hızlıca randevu oluşturun</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link to="/appointments">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-purple-200">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="bg-purple-100 p-3 rounded-full">
                  <History className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Randevu Geçmişi</h3>
                  <p className="text-muted-foreground">Geçmiş randevularınızı görün</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
                <div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Upcoming Appointments */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Clock className="w-5 h-5" />
            <span>Yaklaşan Randevular</span>
          </CardTitle>
          <CardDescription>Önümüzdeki randevularınızın listesi</CardDescription>
        </CardHeader>
        <CardContent>
          {loadingAppointments ? (
            <p>Randevular yükleniyor...</p>
          ) : upcomingAppointments.length > 0 ? (
            <div className="space-y-4">
              {upcomingAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="bg-primary/10 p-2 rounded-full">
                      <User className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold">{appointment.doctor_name}</h4>
                      <p className="text-sm text-muted-foreground">{appointment.service}</p>
                    </div>
                  </div>
                  <div className="text-right space-y-1">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">{formatDate(appointment.appointment_date)}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">{appointment.time || "—"}</span>
                      {getStatusBadge(appointment.status || "pending")}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Yaklaşan randevunuz bulunmuyor</p>
              <Link to="/new-appointment">
                <Button className="mt-4">
                  <Plus className="w-4 h-4 mr-2" />
                  Yeni Randevu Al
                </Button>
              </Link>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default HomePage
