"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { appointmentSchema, type AppointmentFormValues } from "@/lib/validations/appointment"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DatePicker } from "@/components/date-picker"
import { Loader2, Clock, User, Stethoscope, Calendar } from "lucide-react"
import { Patient, Practitioner, Service } from "@/types"
import { formatCurrency } from "@/lib/utils"

interface AppointmentFormProps {
  patients: Patient[]
  practitioners: Practitioner[]
  services: Service[]
  onSubmit: (data: AppointmentFormValues) => void | Promise<void>
  onCancel?: () => void
  isLoading?: boolean
  defaultValues?: Partial<AppointmentFormValues>
}

const TIME_SLOTS = [
  "08:00", "08:30", "09:00", "09:30", "10:00", "10:30",
  "11:00", "11:30", "13:00", "13:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
]

export function AppointmentForm({
  patients,
  practitioners,
  services,
  onSubmit,
  onCancel,
  isLoading = false,
  defaultValues,
}: AppointmentFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      patientId: defaultValues?.patientId || "",
      practitionerId: defaultValues?.practitionerId || "",
      serviceId: defaultValues?.serviceId || "",
      date: defaultValues?.date,
      startTime: defaultValues?.startTime || "",
      notes: defaultValues?.notes || "",
    },
  })

  const selectedDate = watch("date")
  const selectedPatientId = watch("patientId")
  const selectedPractitionerId = watch("practitionerId")
  const selectedServiceId = watch("serviceId")
  const selectedStartTime = watch("startTime")

  const selectedPatient = patients.find((p) => p.id === selectedPatientId)
  const selectedPractitioner = practitioners.find((p) => p.id === selectedPractitionerId)
  const selectedService = services.find((s) => s.id === selectedServiceId)

  // Filter services based on selected practitioner
  const availableServices = selectedPractitionerId
    ? services.filter((s) => s.practitionerIds.includes(selectedPractitionerId))
    : services

  // Filter practitioners based on selected service
  const availablePractitioners = selectedServiceId
    ? practitioners.filter((p) => {
        const service = services.find((s) => s.id === selectedServiceId)
        return service?.practitionerIds.includes(p.id)
      })
    : practitioners

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left Column - Form */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <User className="h-5 w-5" />
                Pilih Pasien
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label>
                  Pasien <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={selectedPatientId}
                  onValueChange={(value) => setValue("patientId", value)}
                >
                  <SelectTrigger className={errors.patientId ? "border-red-500" : ""}>
                    <SelectValue placeholder="Pilih pasien" />
                  </SelectTrigger>
                  <SelectContent>
                    {patients.map((patient) => (
                      <SelectItem key={patient.id} value={patient.id}>
                        {patient.name} - {patient.phone}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.patientId && (
                  <p className="text-sm text-red-500">{errors.patientId.message}</p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Stethoscope className="h-5 w-5" />
                Layanan & Praktisi
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>
                  Layanan <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={selectedServiceId}
                  onValueChange={(value) => {
                    setValue("serviceId", value)
                    // Reset practitioner if not available for this service
                    const service = services.find((s) => s.id === value)
                    if (service && selectedPractitionerId && !service.practitionerIds.includes(selectedPractitionerId)) {
                      setValue("practitionerId", "")
                    }
                  }}
                >
                  <SelectTrigger className={errors.serviceId ? "border-red-500" : ""}>
                    <SelectValue placeholder="Pilih layanan" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableServices.map((service) => (
                      <SelectItem key={service.id} value={service.id}>
                        {service.name} - {formatCurrency(service.price)} ({service.duration} menit)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.serviceId && (
                  <p className="text-sm text-red-500">{errors.serviceId.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label>
                  Praktisi <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={selectedPractitionerId}
                  onValueChange={(value) => setValue("practitionerId", value)}
                >
                  <SelectTrigger className={errors.practitionerId ? "border-red-500" : ""}>
                    <SelectValue placeholder="Pilih praktisi" />
                  </SelectTrigger>
                  <SelectContent>
                    {availablePractitioners.map((practitioner) => (
                      <SelectItem key={practitioner.id} value={practitioner.id}>
                        {practitioner.name} - {practitioner.specializations.join(", ")}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.practitionerId && (
                  <p className="text-sm text-red-500">{errors.practitionerId.message}</p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calendar className="h-5 w-5" />
                Tanggal & Waktu
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>
                  Tanggal <span className="text-red-500">*</span>
                </Label>
                <DatePicker
                  date={selectedDate}
                  onDateChange={(date) => setValue("date", date as Date)}
                  placeholder="Pilih tanggal"
                  disabledDays={(date) => {
                    const today = new Date()
                    today.setHours(0, 0, 0, 0)
                    return date < today
                  }}
                  className={errors.date ? "border-red-500" : ""}
                />
                {errors.date && <p className="text-sm text-red-500">{errors.date.message}</p>}
              </div>

              <div className="space-y-2">
                <Label>
                  Waktu Mulai <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={selectedStartTime}
                  onValueChange={(value) => setValue("startTime", value)}
                >
                  <SelectTrigger className={errors.startTime ? "border-red-500" : ""}>
                    <SelectValue placeholder="Pilih waktu" />
                  </SelectTrigger>
                  <SelectContent>
                    {TIME_SLOTS.map((time) => (
                      <SelectItem key={time} value={time}>
                        <span className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          {time}
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.startTime && (
                  <p className="text-sm text-red-500">{errors.startTime.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Catatan</Label>
                <Textarea
                  id="notes"
                  placeholder="Catatan tambahan (opsional)"
                  rows={3}
                  {...register("notes")}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Summary */}
        <div>
          <Card className="sticky top-4">
            <CardHeader>
              <CardTitle className="text-lg">Ringkasan Appointment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Pasien</span>
                  <span className="font-medium">{selectedPatient?.name || "-"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Layanan</span>
                  <span className="font-medium">{selectedService?.name || "-"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Praktisi</span>
                  <span className="font-medium">{selectedPractitioner?.name || "-"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tanggal</span>
                  <span className="font-medium">
                    {selectedDate
                      ? new Intl.DateTimeFormat("id-ID", { dateStyle: "long" }).format(selectedDate)
                      : "-"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Waktu</span>
                  <span className="font-medium">{selectedStartTime || "-"}</span>
                </div>
                {selectedService && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Durasi</span>
                    <span className="font-medium">{selectedService.duration} menit</span>
                  </div>
                )}
              </div>

              {selectedService && (
                <>
                  <hr />
                  <div className="flex justify-between text-lg font-semibold">
                    <span>Estimasi Biaya</span>
                    <span className="text-coral-600">{formatCurrency(selectedService.price)}</span>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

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
          ) : (
            "Buat Appointment"
          )}
        </Button>
      </div>
    </form>
  )
}
