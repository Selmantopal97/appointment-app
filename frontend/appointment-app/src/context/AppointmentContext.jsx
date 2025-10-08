"use client"

import { createContext, useContext, useState, useEffect } from "react"
import axios from "axios"
import { useAuth } from "./AuthContext"

const AppointmentContext = createContext()

export function AppointmentProvider({ children }) {
    const { token, user } = useAuth()
    const [doctors, setDoctors] = useState([])
    const [services, setServices] = useState([])
    const [filteredDoctors, setFilteredDoctors] = useState([]);
    const [appointments, setAppointments] = useState([])
    const [loadingAppointments, setLoadingAppointments] = useState(true)

    // Doktor ve servisleri veritabanından çek
    const fetchData = async () => {
        try {
            const doctorsRes = await axios.get("http://localhost:5000/doctors", {
                headers: { Authorization: `Bearer ${token}` },
            })
            setDoctors(doctorsRes.data)

            const servicesRes = await axios.get("http://localhost:5000/services", {
                headers: { Authorization: `Bearer ${token}` },
            })
            setServices(servicesRes.data)
        } catch (err) {
            console.error("Error fetching doctors/services:", err.response?.data || err.message)
        }
    }

    useEffect(() => {
        if (token) fetchData()
    }, [token])

    const filterDoctorsByService = (serviceId) => {
        const filtered = doctors.filter((doctor) => doctor.service_id === parseInt(serviceId));
        setFilteredDoctors(filtered);
    };


    // Yeni randevu oluştur
    const createAppointment = async (appointmentData) => {
        try {
            const res = await axios.post(
                "http://localhost:5000/appointments/new-appointment",
                { ...appointmentData }, // doctor_id, service, appointment_date, notes
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            )
            return { success: true, data: res.data }
        } catch (err) {
            console.error("Appointment error:", err.response?.data || err.message)
            return { success: false, error: err.response?.data?.error || "Randevu kaydedilemedi" }
        }
    }

    const fetchAppointments = async () => {
        if (!token) return
        try {
            setLoadingAppointments(true)
            const res = await axios.get("http://localhost:5000/appointments", {
                headers: { Authorization: `Bearer ${token}` },
            })
            setAppointments(res.data)
        } catch (err) {
            console.error("Error fetching appointments:", err.response?.data || err.message)
        } finally {
            setLoadingAppointments(false)
        }
    }

    useEffect(() => {
        if (token) fetchAppointments()
    }, [token])

    const deleteAppointment = async (id) => {
        if (!token) return { success: false, error: "Token yok" }
        try {
            await axios.delete(`http://localhost:5000/appointments/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            })

            // Silme başarılı olursa frontend listesini güncelle
            setAppointments((prev) => prev.filter((appt) => appt.id !== id))

            return { success: true }
        } catch (err) {
            console.error("Delete error:", err.response?.data || err.message)
            return { success: false, error: err.response?.data?.error || "Randevu silinemedi" }
        }
    }


    return (
        <AppointmentContext.Provider value={{ doctors, services, filteredDoctors, appointments, loadingAppointments, fetchAppointments, filterDoctorsByService, createAppointment, deleteAppointment }}>
            {children}
        </AppointmentContext.Provider>
    )
}

export const useAppointment = () => useContext(AppointmentContext)
