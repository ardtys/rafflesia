"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { practitionerSchema, type PractitionerFormValues } from "@/lib/validations/practitioner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SPECIALIZATIONS, LABELS } from "@/lib/constants"
import { Loader2, User, Clock, Plus, Trash2 } from "lucide-react"
import { Practitioner, DayOfWeek } from "@/types"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useState } from "react"

interface PractitionerFormProps {
  defaultValues?: Partial<Practitioner>
  onSubmit: (data: PractitionerFormValues) => void | Promise<void>
  onCancel?: () => void
  isLoading?: boolean
  mode?: "create" | "edit"
}

interface ScheduleEntry {
  day: DayOfWeek
  startTime: string
  endTime: string
  maxPatients?: number
}

const TIME_OPTIONS = Array.from({ length: 24 }, (_, i) => {
  const hour = i.toString().padStart(2, "0")
  return [`${hour}:00`, `${hour}:30`]
}).flat()

export function PractitionerForm({
  defaultValues,
  onSubmit,
  onCancel,
  isLoading = false,
  mode = "create",
}: PractitionerFormProps) {
  const [schedules, setSchedules] = useState<ScheduleEntry[]>(
    defaultValues?.schedule?.map((s) => ({
      day: s.day as DayOfWeek,
      startTime: s.startTime,
      endTime: s.endTime,
      maxPatients: s.maxPatients,
    })) || []
  )

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<PractitionerFormValues>({
    resolver: zodResolver(practitionerSchema),
    defaultValues: {
      name: defaultValues?.name || "",
      email: defaultValues?.email || "",
      phone: defaultValues?.phone || "",
      specializations: defaultValues?.specializations || [],
      licenseNumber: defaultValues?.licenseNumber || "",
      schedule: defaultValues?.schedule || [],
      isActive: defaultValues?.isActive ?? true,
    },
  })

  const selectedSpecializations = watch("specializations")
  const isActive = watch("isActive")

  const toggleSpecialization = (spec: string) => {
    const current = selectedSpecializations || []
    const updated = current.includes(spec)
      ? current.filter((s) => s !== spec)
      : [...current, spec]
    setValue("specializations", updated)
  }

  const addSchedule = () => {
    setSchedules([...schedules, { day: "senin", startTime: "08:00", endTime: "17:00" }])
  }

  const removeSchedule = (index: number) => {
    setSchedules(schedules.filter((_, i) => i !== index))
  }

  const updateSchedule = (index: number, field: keyof ScheduleEntry, value: string | number) => {
    const updated = [...schedules]
    updated[index] = { ...updated[index], [field]: value }
    setSchedules(updated)
  }

  const handleFormSubmit = (data: PractitionerFormValues) => {
    onSubmit({ ...data, schedule: schedules })
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <User className="h-5 w-5" />
            Informasi Praktisi
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="name">
              Nama Lengkap <span className="text-red-500">*</span>
            </Label>
            <Input
              id="name"
              placeholder="Nama praktisi"
              {...register("name")}
              className={errors.name ? "border-red-500" : ""}
            />
            {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="email@contoh.com"
              {...register("email")}
              className={errors.email ? "border-red-500" : ""}
            />
            {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">
              No. Telepon <span className="text-red-500">*</span>
            </Label>
            <Input
              id="phone"
              placeholder="08xxxxxxxxxx"
              {...register("phone")}
              className={errors.phone ? "border-red-500" : ""}
            />
            {errors.phone && <p className="text-sm text-red-500">{errors.phone.message}</p>}
          </div>

          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="licenseNumber">No. Lisensi/STR</Label>
            <Input
              id="licenseNumber"
              placeholder="Nomor Surat Tanda Registrasi"
              {...register("licenseNumber")}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            Spesialisasi <span className="text-red-500">*</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {errors.specializations && (
            <p className="mb-4 text-sm text-red-500">{errors.specializations.message}</p>
          )}
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {SPECIALIZATIONS.map((spec) => (
              <div
                key={spec}
                className={`flex cursor-pointer items-center space-x-3 rounded-lg border p-3 transition-colors ${
                  selectedSpecializations?.includes(spec)
                    ? "border-coral-500 bg-coral-50"
                    : "hover:border-gray-300"
                }`}
                onClick={() => toggleSpecialization(spec)}
              >
                <Checkbox
                  id={spec}
                  checked={selectedSpecializations?.includes(spec)}
                  onCheckedChange={() => toggleSpecialization(spec)}
                />
                <Label htmlFor={spec} className="cursor-pointer font-normal">
                  {spec}
                </Label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Clock className="h-5 w-5" />
              Jadwal Praktik
            </CardTitle>
            <Button type="button" variant="outline" size="sm" onClick={addSchedule}>
              <Plus className="mr-2 h-4 w-4" />
              Tambah Jadwal
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {schedules.length === 0 ? (
            <p className="text-center text-muted-foreground">
              Belum ada jadwal. Klik tombol di atas untuk menambahkan.
            </p>
          ) : (
            schedules.map((schedule, index) => (
              <div
                key={index}
                className="grid gap-4 rounded-lg border p-4 sm:grid-cols-5"
              >
                <div className="space-y-2">
                  <Label>Hari</Label>
                  <Select
                    value={schedule.day}
                    onValueChange={(value) => updateSchedule(index, "day", value as DayOfWeek)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(LABELS.DAYS).map(([value, label]) => (
                        <SelectItem key={value} value={value}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Mulai</Label>
                  <Select
                    value={schedule.startTime}
                    onValueChange={(value) => updateSchedule(index, "startTime", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {TIME_OPTIONS.map((time) => (
                        <SelectItem key={time} value={time}>
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Selesai</Label>
                  <Select
                    value={schedule.endTime}
                    onValueChange={(value) => updateSchedule(index, "endTime", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {TIME_OPTIONS.map((time) => (
                        <SelectItem key={time} value={time}>
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Maks Pasien</Label>
                  <Input
                    type="number"
                    min={1}
                    value={schedule.maxPatients || ""}
                    onChange={(e) =>
                      updateSchedule(index, "maxPatients", parseInt(e.target.value) || 0)
                    }
                    placeholder="10"
                  />
                </div>

                <div className="flex items-end">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="text-red-500 hover:bg-red-50 hover:text-red-600"
                    onClick={() => removeSchedule(index)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center space-x-3">
            <Checkbox
              id="isActive"
              checked={isActive}
              onCheckedChange={(checked) => setValue("isActive", !!checked)}
            />
            <div className="space-y-1">
              <Label htmlFor="isActive" className="cursor-pointer font-normal">
                Praktisi Aktif
              </Label>
              <p className="text-sm text-muted-foreground">
                Praktisi yang tidak aktif tidak akan tersedia untuk appointment
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex justify-end gap-4">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading}>
            Batal
          </Button>
        )}
        <Button type="submit" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Menyimpan...
            </>
          ) : mode === "create" ? (
            "Simpan Praktisi"
          ) : (
            "Update Praktisi"
          )}
        </Button>
      </div>
    </form>
  )
}
