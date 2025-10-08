import { useEffect, useState } from "react"
import axios from "axios"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

export default function AdminAppointments() {
    const [appointments, setAppointments] = useState([])

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const token = localStorage.getItem("token") // ✅ login sonrası token burada
                const res = await axios.get("http://localhost:5000/appointments", {
                    headers: { Authorization: `Bearer ${token}` },
                })
                setAppointments(res.data)
            } catch (err) {
                console.error("Randevular alınamadı:", err)
            }
        }

        fetchAppointments()
    }, [])

    return (
        <Card className="mt-6">
            <CardHeader>
                <CardTitle>Tüm Randevular</CardTitle>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>ID</TableHead>
                            <TableHead>Müşteri</TableHead>
                            <TableHead>Doktor</TableHead>
                            <TableHead>Hizmet</TableHead>
                            <TableHead>Tarih</TableHead>
                            <TableHead>Notlar</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {appointments.map((appt) => (
                            <TableRow key={appt.id}>
                                <TableCell>{appt.id}</TableCell>
                                <TableCell>{appt.customer_name}</TableCell>
                                <TableCell>{appt.doctor_name}</TableCell>
                                <TableCell>{appt.service}</TableCell>
                                <TableCell>
                                    {new Date(appt.appointment_date).toLocaleString("tr-TR")}
                                </TableCell>
                                <TableCell>{appt.notes}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}
