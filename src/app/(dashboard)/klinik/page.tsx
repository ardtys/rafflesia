"use client"

import { useState } from "react"
import { useDataStore } from "@/stores/data-store"
import { useToast } from "@/hooks/use-toast"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { PageHeader } from "@/components/decorative"
import { LABELS } from "@/lib/constants"
import {
  Building2,
  Phone,
  Mail,
  MapPin,
  Clock,
  Save,
  Loader2,
} from "lucide-react"

export default function KlinikPage() {
  const clinic = useDataStore((state) => state.clinic)
  const updateClinic = useDataStore((state) => state.updateClinic)
  const { toast } = useToast()

  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: clinic.name,
    address: clinic.address,
    phone: clinic.phone,
    email: clinic.email || "",
  })
  const [schedules, setSchedules] = useState(clinic.schedule)

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const toggleDay = (dayIndex: number) => {
    const updated = [...schedules]
    updated[dayIndex] = { ...updated[dayIndex], isOpen: !updated[dayIndex].isOpen }
    setSchedules(updated)
  }

  const updateTime = (dayIndex: number, field: "openTime" | "closeTime", value: string) => {
    const updated = [...schedules]
    updated[dayIndex] = { ...updated[dayIndex], [field]: value }
    setSchedules(updated)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      updateClinic({
        name: formData.name,
        address: formData.address,
        phone: formData.phone,
        email: formData.email || undefined,
        schedule: schedules,
      })

      toast({
        title: "Berhasil",
        description: "Data klinik berhasil diperbarui",
        variant: "success",
      })
    } catch {
      toast({
        title: "Gagal",
        description: "Terjadi kesalahan saat memperbarui data klinik",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Kelola Klinik"
        subtitle="Pengaturan informasi dan jadwal operasional klinik"
      />

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Informasi Klinik */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Informasi Klinik
            </CardTitle>
            <CardDescription>
              Data dasar klinik yang akan ditampilkan ke pasien
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="name">Nama Klinik</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                placeholder="Nama klinik"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">
                <Phone className="mr-1 inline h-4 w-4" />
                No. Telepon
              </Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                placeholder="021-xxxxxxxx"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">
                <Mail className="mr-1 inline h-4 w-4" />
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                placeholder="email@klinik.com"
              />
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="address">
                <MapPin className="mr-1 inline h-4 w-4" />
                Alamat
              </Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) => handleInputChange("address", e.target.value)}
                placeholder="Alamat lengkap klinik"
              />
            </div>
          </CardContent>
        </Card>

        {/* Layanan Aktif */}
        <Card>
          <CardHeader>
            <CardTitle>Layanan Aktif</CardTitle>
            <CardDescription>
              Tipe layanan yang tersedia di klinik ini
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {clinic.services.map((service) => (
                <Badge key={service} variant="default" className="text-sm">
                  {LABELS.SERVICE_TYPES[service]}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Jadwal Operasional */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Jadwal Operasional
            </CardTitle>
            <CardDescription>
              Atur jam buka dan tutup klinik untuk setiap hari
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {schedules.map((schedule, index) => (
                <div
                  key={schedule.day}
                  className="flex flex-col gap-4 rounded-lg border p-4 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-3 sm:w-40">
                    <Checkbox
                      id={schedule.day}
                      checked={schedule.isOpen}
                      onCheckedChange={() => toggleDay(index)}
                    />
                    <Label
                      htmlFor={schedule.day}
                      className={`cursor-pointer font-medium ${
                        !schedule.isOpen ? "text-muted-foreground" : ""
                      }`}
                    >
                      {LABELS.DAYS[schedule.day]}
                    </Label>
                  </div>

                  {schedule.isOpen ? (
                    <div className="flex flex-1 items-center gap-2">
                      <Input
                        type="time"
                        value={schedule.openTime}
                        onChange={(e) => updateTime(index, "openTime", e.target.value)}
                        className="w-32"
                      />
                      <span className="text-muted-foreground">-</span>
                      <Input
                        type="time"
                        value={schedule.closeTime}
                        onChange={(e) => updateTime(index, "closeTime", e.target.value)}
                        className="w-32"
                      />
                    </div>
                  ) : (
                    <div className="flex-1">
                      <Badge variant="secondary">Tutup</Badge>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Submit Button */}
        <div className="flex justify-end">
          <Button type="submit" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Menyimpan...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Simpan Perubahan
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  )
}
