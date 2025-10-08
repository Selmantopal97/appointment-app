"use client"

import { createContext, useContext, useState, useEffect } from "react"
import axios from "axios"
import { useAuth } from "./AuthContext" // AuthContext’ten token ve user bilgilerini alıyoruz

const ProfileContext = createContext()

export function ProfileProvider({ children }) {
    const { token, user } = useAuth()
    const [profile, setProfile] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        bio: "",
    })
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState("")

    // Profil bilgilerini backend’den çek
    const fetchProfile = async () => {
        if (!token) return
        setIsLoading(true)
        try {
            const res = await axios.get("http://localhost:5000/profile", {
                headers: { Authorization: `Bearer ${token}` },
            })
            setProfile(res.data)
        } catch (err) {
            console.error("Profile fetch error:", err.response?.data || err.message)
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        fetchProfile()
    }, [token])


    const updateProfile = async (updatedData) => {
        try {
            setIsLoading(true)
            setError(null)

            // newPassword varsa backend'e gönder
            const payload = { ...updatedData }
            if (!payload.newPassword) {
                delete payload.newPassword // boşsa hiç gönderme
            }

            const res = await fetch("http://localhost:5000/profile", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
                body: JSON.stringify(payload),
            })

            if (!res.ok) {
                const errData = await res.json()
                throw new Error(errData.error || "Profil güncellenemedi")
            }

            const data = await res.json()

            // ✅ Profil tekrar fetch et
            await fetchProfile()

            return { success: true, data }
        } catch (err) {
            setError(err.message)
            return { success: false }
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        fetchProfile()
    }, [])


    return (
        <ProfileContext.Provider value={{ profile, fetchProfile, updateProfile, isLoading, error }}>
            {children}
        </ProfileContext.Provider>
    )
}

export const useProfile = () => useContext(ProfileContext)
