"use client"

import { useParams, useRouter } from "next/navigation"
import { useState } from "react"
import { usePractitioners } from "@/hooks/use-practitioners"
import { useToast } from "@/hooks/use-toast"
import { PageHeader } from "@/components/decorative"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { LABELS } from "@/lib/constants"
import type { DayOfWeek, PractitionerSchedule } from "@/types"
import {
  ArrowLeft,
  Save,
  Loader2,
  Clock,
} from "lucide-react"

const DAYS: DayOfWeek[] = ["senin", "selasa", "rabu", "kamis", "jumat", "sabtu", "minggu"]

interface ScheduleFormItem {
  day: DayOfWeek
  startTime: string
  endTime: string
  isEnabled: boolean
}

export default function PractitionerSchedulePage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const practitionerId = params.id as string

  const { practitioners, updatePractitioner } = usePractitioners()
  const practitioner = practitioners.find((p) => p.id === practitionerId)

  const [isLoading, setIsLoading] = useState(false)
  const [schedules, setSchedules] = useState<ScheduleFormItem[]>(() => {
    return DAYS.map((day) => {
      const existing = practitioner?.schedule.find((s) => s.day === day)
      return {
        day,
        startTime: existing?.startTime || "09:00",
        endTime: existing?.endTime || "17:00",
        isEnabled: !!existing,
      }
    })
  })

  if (!practitioner) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <p className="text-muted-foreground">Praktisi tidak ditemukan</p>
        <Button variant="outline" className="mt-4" onClick={() => router.back()}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Kembali
        </Button>
      </div>
    )
  }

  const toggleDay = (dayIndex: number) => {
    const updated = [...schedules]
    updated[dayIndex] = { ...updated[dayIndex], isEnabled: !updated[dayIndex].isEnabled }
    setSchedules(updated)
  }

  const updateTime = (dayIndex: number, field: "startTime" | "endTime", value: string) => {
    const updated = [...schedules]
    updated[dayIndex] = { ...updated[dayIndex], [field]: value }
    setSchedules(updated)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // Validate schedules
      for (const schedule of schedules) {
        if (schedule.isEnabled) {
          if (schedule.startTime >= schedule.endTime) {
            toast({
              title: "Validasi Gagal",
              description: `Jam mulai harus lebih awal dari jam selesai untuk ${LABELS.DAYS[schedule.day]}`,
              variant: "destructive",
            })
            setIsLoading(false)
            return
          }
        }
      }

      // Convert form items to PractitionerSchedule format (only enabled days)
      const newSchedule: PractitionerSchedule[] = schedules
        .filter((s) => s.isEnabled)
        .map((s) => ({
          clinicId: "cln_001",
          day: s.day,
          startTime: s.startTime,
          endTime: s.endTime,
        }))

      updatePractitioner(practitionerId, {
        schedule: newSchedule,
      })

      toast({
        title: "Berhasil",
        description: "Jadwal praktisi berhasil diperbarui",
        variant: "success",
      })

      router.push(`/praktisi/${practitionerId}`)
    } catch {
      toast({
        title: "Gagal",
        description: "Terjadi kesalahan saat menyimpan jadwal",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const applyToAll = (startTime: string, endTime: string) => {
    setSchedules((prev) =>
      prev.map((s) =>
        s.isEnabled ? { ...s, startTime, endTime } : s
      )
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <PageHeader
          title="Kelola Jadwal Praktisi"
          subtitle={`Atur jadwal praktik untuk ${practitioner.name}`}
        />
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Tindakan Cepat</CardTitle>
            <CardDescription>
              Terapkan jam yang sama ke semua hari yang aktif
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap items-end gap-4">
              <div className="space-y-2">
                <Label>Jam Mulai</Label>
                <Input
                  type="time"
                  defaultValue="09:00"
                  className="w-32"
                  id="bulk-start"
                />
              </div>
              <div className="space-y-2">
                <Label>Jam Selesai</Label>
                <Input
                  type="time"
                  defaultValue="17:00"
                  className="w-32"
                  id="bulk-end"
                />
              </div>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  const start = (document.getElementById("bulk-start") as HTMLInputElement).value
                  const end = (document.getElementById("bulk-end") as HTMLInputElement).value
                  applyToAll(start, end)
                }}
              >
                Terapkan ke Semua
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Schedule Grid */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Jadwal Praktik Mingguan
            </CardTitle>
            <CardDescription>
              Centang hari yang tersedia dan atur jam praktik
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
                      checked={schedule.isEnabled}
                      onCheckedChange={() => toggleDay(index)}
                    />
                    <Label
                      htmlFor={schedule.day}
                      className={`cursor-pointer font-medium ${
                        !schedule.isEnabled ? "text-muted-foreground" : ""
                      }`}
                    >
                      {LABELS.DAYS[schedule.day]}
                    </Label>
                  </div>

                  {schedule.isEnabled ? (
                    <div className="flex flex-1 items-center gap-2">
                      <Input
                        type="time"
                        value={schedule.startTime}
                        onChange={(e) => updateTime(index, "startTime", e.target.value)}
                        className="w-32"
                      />
                      <span className="text-muted-foreground">-</span>
                      <Input
                        type="time"
                        value={schedule.endTime}
                        onChange={(e) => updateTime(index, "endTime", e.target.value)}
                        className="w-32"
                      />
                    </div>
                  ) : (
                    <div className="flex-1">
                      <span className="text-sm text-muted-foreground">
                        Tidak tersedia
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Submit Button */}
        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={() => router.back()}>
            Batal
          </Button>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Menyimpan...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Simpan Jadwal
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  )
}
