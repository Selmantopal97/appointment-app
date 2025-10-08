"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card"
import { Label } from "../components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select"
import { Textarea } from "../components/ui/textarea"
import { Calendar, Clock, User, FileText, CheckCircle, ArrowLeft } from "lucide-react"
import { useAppointment } from "../context/AppointmentContext"

function NewAppointment() {
  const navigate = useNavigate()
  const { services, filteredDoctors, filterDoctorsByService, createAppointment } = useAppointment()

  const [formData, setFormData] = useState({
    service: "",
    doctor_name: "",
    date: "",
    time: "",
    notes: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setError("")
  }

  const handleSelectChange = (name, value) => {
    setFormData({ ...formData, [name]: value })
    setError("")
    if (name === "service") {
      const selectedService = services.find((s) => s.name === value)
      if (selectedService) {
        filterDoctorsByService(selectedService.id) // servise göre doktorları filtrele
        setFormData((prev) => ({ ...prev, doctor_name: "" })) // doktor seçimini sıfırla
      }
    }
  }

  const validateForm = () => {
    if (!formData.service || !formData.doctor_name || !formData.date || !formData.time) {
      return "Lütfen tüm zorunlu alanları doldurun"
    }
    const selectedDate = new Date(formData.date)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (selectedDate < today) return "Geçmiş bir tarih seçemezsiniz"
    return null
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    const validationError = validateForm()
    if (validationError) {
      setError(validationError)
      setIsLoading(false)
      return
    }

    try {
      const appointmentDate = new Date(`${formData.date}T${formData.time}:00`)
        .toISOString()
        .slice(0, 19)
        .replace("T", " ")

      const res = await createAppointment({
        doctor_name: formData.doctor_name,
        service: formData.service,
        appointment_date: appointmentDate,
        notes: formData.notes,
      })

      if (!res.success) throw new Error(res.error)
      setSuccess(true)
      setTimeout(() => navigate("/"), 2000)
    } catch (err) {
      setError(err.message || "Bir hata oluştu")
    } finally {
      setIsLoading(false)
    }
  }

  if (success) {
    return (
      <div className="max-w-md mx-auto">
        <Card className="shadow-lg">
          <CardContent className="pt-6 text-center">
            <div className="mx-auto w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-green-700">Randevu Oluşturuldu!</h2>
            <p className="text-muted-foreground">
              Randevunuz başarıyla oluşturuldu. Ana sayfaya yönlendiriliyorsunuz...
            </p>
            <div className="bg-green-50 p-4 rounded-lg text-left">
              <p><strong>Doktor:</strong> {formData.doctor_name}</p>
              <p><strong>Servis:</strong> {formData.service}</p>
              <p><strong>Tarih:</strong> {new Date(formData.date).toLocaleDateString("tr-TR")}</p>
              <p><strong>Saat:</strong> {formData.time}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate("/")} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" /> Ana Sayfaya Dön
        </Button>
        <h1 className="text-3xl font-bold">Yeni Randevu Al</h1>
        <p className="text-muted-foreground mt-2">Randevu bilgilerinizi doldurun</p>
      </div>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="w-5 h-5" /> Randevu Bilgileri
          </CardTitle>
          <CardDescription>Lütfen tüm zorunlu alanları doldurun</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Service Selection */}
            <div className="space-y-2">
              <Label htmlFor="service" className="flex items-center space-x-2">
                <FileText className="w-4 h-4" /> <span>Randevu Alanı *</span>
              </Label>
              <Select
                onValueChange={(value) => handleSelectChange("service", value)}
                value={formData.service}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Servis seçiniz" />
                </SelectTrigger>
                <SelectContent>
                  {services.map((service) => (
                    <SelectItem key={service.id} value={service.name}>
                      {service.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Doctor Selection */}
            <div className="space-y-2">
              <Label htmlFor="doctor" className="flex items-center space-x-2">
                <User className="w-4 h-4" /> <span>Doktor Seçimi *</span>
              </Label>
              <Select
                onValueChange={(value) => handleSelectChange("doctor_name", value)}
                value={formData.doctor_name}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Doktor seçiniz" />
                </SelectTrigger>
                <SelectContent>
                  {filteredDoctors.map((doctor) => (
                    <SelectItem key={doctor.id} value={doctor.name}>
                      {doctor.name} - {doctor.specialty}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Date and Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date" className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" /> <span>Tarih *</span>
                </Label>
                <Input
                  id="date"
                  name="date"
                  type="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  min={new Date().toISOString().split("T")[0]}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time" className="flex items-center space-x-2">
                  <Clock className="w-4 h-4" /> <span>Saat *</span>
                </Label>
                <Input
                  id="time"
                  name="time"
                  type="time"
                  value={formData.time}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <Label htmlFor="notes">Notlar (Opsiyonel)</Label>
              <Textarea
                id="notes"
                name="notes"
                placeholder="Randevunuzla ilgili özel notlarınız varsa buraya yazabilirsiniz..."
                value={formData.notes}
                onChange={handleInputChange}
                rows={3}
              />
            </div>

            {error && (
              <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">{error}</div>
            )}

            <div className="flex space-x-4">
              <Button type="button" variant="outline" onClick={() => navigate("/")} className="flex-1">
                İptal
              </Button>
              <Button type="submit" disabled={isLoading} className="flex-1">
                {isLoading ? "Randevu Oluşturuluyor..." : "Randevu Oluştur"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default NewAppointment
