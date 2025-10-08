"use client"

import { useEffect } from "react"
import { useAppointment } from "../context/AppointmentContext"
import { Button } from "../components/ui/button"
import { Trash2 } from "lucide-react"

function AppointmentHistory() {
  const { appointments, loadingAppointments, fetchAppointments, deleteAppointment } = useAppointment()

  useEffect(() => {
    fetchAppointments()
  }, [])

  const handleDelete = async (id) => {
    if (window.confirm("Bu randevuyu silmek istediğinize emin misiniz?")) {
      const result = await deleteAppointment(id)
      if (!result.success) {
        alert(result.error)
      }
    }
  }

  if (loadingAppointments) {
    return <p className="p-4">Randevular yükleniyor...</p>
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <h2 className="text-2xl font-bold mb-4">Randevu Geçmişi</h2>

      {appointments.length === 0 ? (
        <p>Henüz randevunuz bulunmamaktadır.</p>
      ) : (
        <ul className="space-y-4">
          {appointments.map((appt) => (
            <li
              key={appt.id}
              className="p-4 border rounded-lg shadow-sm bg-card flex justify-between items-center">
              <div>
                <p><strong>Doktor:</strong> {appt.doctor_name}</p>
                <p><strong>Servis:</strong> {appt.service}</p>
                <p><strong>Tarih:</strong> {new Date(appt.appointment_date).toLocaleString()}</p>
                {appt.notes && <p><strong>Not:</strong> {appt.notes}</p>}
              </div>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => handleDelete(appt.id)}
              >
                <Trash2 className="w-4 h-4 mr-1" />
                Sil
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default AppointmentHistory
