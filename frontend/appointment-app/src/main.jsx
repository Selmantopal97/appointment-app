import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App"
import { AuthProvider } from "./context/AuthContext"
import { AppointmentProvider } from "./context/AppointmentContext"
import { ProfileProvider } from "./context/ProfileContext"
import { BrowserRouter as Router } from "react-router-dom"
import "./index.css"

const root = ReactDOM.createRoot(document.getElementById("root"))

root.render(
  <React.StrictMode>
    <Router>
      <AuthProvider>
        <AppointmentProvider>
          <ProfileProvider>
            <App />
          </ProfileProvider>
        </AppointmentProvider>
      </AuthProvider>
    </Router>
  </React.StrictMode>
)
