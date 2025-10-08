"use client"
import { createContext, useContext, useEffect, useMemo, useState } from "react"
import { jwtDecode } from "jwt-decode"
import axios from "axios"
import { useNavigate } from "react-router-dom"

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [token, setToken] = useState(null)
    const [loading, setLoading] = useState(true)
    const [user, setUser] = useState(null) // { id, username, role }
    const navigate = useNavigate()

    // Token decode helper
    const decode = (tkn) => {
        try {
            return jwtDecode(tkn)
        } catch {
            return null
        }
    }

    // Uygulama açıldığında localStorage’dan token çek
    useEffect(() => {
        const savedToken = localStorage.getItem("token")
        if (savedToken) {
            setToken(savedToken)
            const decoded = decode(savedToken)
            if (decoded && decoded.exp * 1000 > Date.now()) {
                setToken(savedToken)
                setUser({
                    id: decoded.id,
                    username: decoded.username,
                    role: decoded.role
                })
                axios.defaults.headers.common.Authorization = `Bearer ${savedToken}`

                const timeout = decoded.exp * 1000 - Date.now()
                setTimeout(() => {
                    logout()
                    navigate("auth/login", { replace: true })
                }, timeout)

            } else {
                logout()
                navigate("auth/login", { replace: true })
            }
        } else {
            // Token hiç yoksa
            logout()
            navigate("auth/login", { replace: true })
        }
        setLoading(false)
    }, [])

    const register = async (formData) => {
        try {
            const res = await axios.post("http://localhost:5000/auth/register", formData)
            return { success: true, data: res.data }
        } catch (err) {
            console.error("Register error:", err.response?.data || err.message)
            return { success: false, error: err.response?.data?.error || "Kayıt başarısız" }
        }
    }

    const login = async (userData) => {
        try {
            const { data } = await axios.post("http://localhost:5000/auth/login", userData)
            localStorage.setItem("token", data.token)
            setToken(data.token)

            const decoded = decode(data.token)

            if (decoded) {
                setUser({
                    id: decoded.id,
                    username: decoded.username,
                    lastName: decoded.lastName,
                    role: decoded.role
                })
            } else {
                logout()
            }
        } catch (err) {
            console.error("Login error:", err.response?.data || err.message)
        }
    }



    // Logout
    const logout = () => {
        localStorage.removeItem("token")
        delete axios.defaults.headers.common.Authorization
        setToken(null)
        setUser(null)
    }

    // Context değerleri
    const value = useMemo(
        () => ({
            token,
            user,
            login,
            logout,
            register,
            isAuthenticated: !!user,
            loading
        }),
        [token, user, loading]
    )

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
