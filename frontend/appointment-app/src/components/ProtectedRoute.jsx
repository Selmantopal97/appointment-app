import { Navigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

function ProtectedRoute({ children, requireRole }) {
    const { isAuthenticated, loading, user } = useAuth()

    const token = localStorage.getItem("token")
    if (!token) {
        localStorage.removeItem("token")
        return <Navigate to="auth/login" replace />
    }

    if (loading) return <>Loading...</>
    if (!loading && !isAuthenticated) {
        return <Navigate to="/auth/login" replace />
    }

    if (!loading && isAuthenticated && requireRole && user.role !== requireRole) {
        // Örn: admin sayfasına normal kullanıcı girmeye çalışırsa
        return <Navigate to="/" replace />
    }

    return children
}

export default ProtectedRoute
