"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card"
import { Label } from "../components/ui/label"
import { CheckCircle, Edit, Save, X, ArrowLeft } from "lucide-react"
import { useProfile } from "../context/ProfileContext"

function Profile() {
  const navigate = useNavigate()
  const { profile, updateProfile, isLoading, error } = useProfile()
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState({ ...profile, newPassword: "" }) // ✅ şifre alanı eklendi
  const [success, setSuccess] = useState("")

  useEffect(() => {
    if (!isLoading && !profile) {
      navigate("/login")
    }
  }, [profile, isLoading, navigate])

  useEffect(() => {
    setEditData({ ...profile, newPassword: "" }) // ✅ her defasında sıfırlansın
  }, [profile])

  const handleChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value })
  }

  const handleSave = async () => {
    const res = await updateProfile(editData)
    if (res.success) {
      setSuccess("Profil başarıyla güncellendi!")
      setIsEditing(false)
      setTimeout(() => setSuccess(""), 3000)
    }
  }

  const handleCancel = () => {
    setEditData({ ...profile, newPassword: "" })
    setIsEditing(false)
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Button variant="ghost" onClick={() => navigate("/")} className="mb-4">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Ana Sayfaya Dön
      </Button>

      {success && (
        <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-md flex items-center space-x-2">
          <CheckCircle className="w-4 h-4" />
          <span>{success}</span>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-md flex items-center space-x-2">
          <X className="w-4 h-4" />
          <span>{error}</span>
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Profil Bilgileri</CardTitle>
          <CardDescription>Kişisel bilgilerinizi görüntüleyin ve düzenleyin</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="firstName">Ad</Label>
            {isEditing ? (
              <Input id="firstName" name="firstName" value={editData.firstName || ""} onChange={handleChange} />
            ) : (
              <p className="p-2 bg-muted/50 rounded-md">{profile.firstName}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="lastName">Soyad</Label>
            {isEditing ? (
              <Input id="lastName" name="lastName" value={editData.lastName || ""} onChange={handleChange} />
            ) : (
              <p className="p-2 bg-muted/50 rounded-md">{profile.lastName}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">E-posta</Label>
            {isEditing ? (
              <Input id="email" name="email" value={editData.email || ""} onChange={handleChange} />
            ) : (
              <p className="p-2 bg-muted/50 rounded-md">{profile.email}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="birth_date">Doğum Tarihi</Label>
            {isEditing ? (
              <Input
                id="birth_date"
                name="birth_date"
                type="date"
                value={editData.birth_date || ""}
                onChange={handleChange}
              />
            ) : (
              <p className="p-2 bg-muted/50 rounded-md">
                {profile.birth_date ? profile.birth_date.split("T")[0] : ""}</p>
            )}
          </div>

          {/* ✅ Şifre Güncelleme Alanı */}
          {isEditing && (
            <div className="space-y-2">
              <Label htmlFor="newPassword">Yeni Şifre</Label>
              <Input
                type="password"
                id="newPassword"
                name="newPassword"
                value={editData.newPassword || ""}
                onChange={handleChange}
                placeholder="Yeni şifrenizi girin"
              />
            </div>
          )}

          <div className="flex space-x-2">
            {isEditing ? (
              <>
                <Button onClick={handleSave} disabled={isLoading}>
                  <Save className="w-4 h-4 mr-2" /> Kaydet
                </Button>
                <Button onClick={handleCancel} variant="outline">
                  <X className="w-4 h-4 mr-2" /> İptal
                </Button>
              </>
            ) : (
              <Button onClick={() => setIsEditing(true)} variant="outline">
                <Edit className="w-4 h-4 mr-2" /> Düzenle
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Profile
