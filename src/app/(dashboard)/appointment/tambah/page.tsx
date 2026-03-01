"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { usePatients } from "@/hooks/use-patients"
import { usePractitioners } from "@/hooks/use-practitioners"
import { useServices } from "@/hooks/use-services"
import { useAppointments } from "@/hooks/use-appointments"
import { useToast } from "@/hooks/use-toast"
import { AppointmentForm } from "@/components/forms/appointment-form"
import { PageHeader } from "@/components/decorative"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import type { AppointmentFormValues } from "@/lib/validations/appointment"
import { minutesToTime, parseTimeToMinutes } from "@/lib/utils"

export default function TambahAppointmentPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const { patients } = usePatients()
  const { activePractitioners } = usePractitioners()
  const { activeServices, getServiceById } = useServices()
  const { addAppointment } = useAppointments()

  const handleSubmit = async (data: AppointmentFormValues) => {
    setIsLoading(true)
    try {
      const patient = patients.find((p) => p.id === data.patientId)
      const practitioner = activePractitioners.find((p) => p.id === data.practitionerId)
      const service = getServiceById(data.serviceId)

      if (!patient || !practitioner || !service) {
        throw new Error("Data tidak lengkap")
      }

      // Calculate end time based on service duration
      const startMinutes = parseTimeToMinutes(data.startTime)
      const endMinutes = startMinutes + service.duration
      const endTime = minutesToTime(endMinutes)

      addAppointment({
        patientId: data.patientId,
        patientName: patient.name,
        practitionerId: data.practitionerId,
        practitionerName: practitioner.name,
        serviceId: data.serviceId,
        serviceName: service.name,
        date: data.date,
        startTime: data.startTime,
        endTime: endTime,
        status: "terjadwal",
        notes: data.notes,
      })

      toast({
        title: "Berhasil",
        description: "Appointment berhasil dibuat",
        variant: "success",
      })

      router.push("/appointment")
    } catch {
      toast({
        title: "Gagal",
        description: "Terjadi kesalahan saat membuat appointment",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <PageHeader
          title="Buat Appointment Baru"
          subtitle="Jadwalkan kunjungan pasien ke klinik"
        />
      </div>

      <AppointmentForm
        patients={patients}
        practitioners={activePractitioners}
        services={activeServices}
        onSubmit={handleSubmit}
        onCancel={() => router.back()}
        isLoading={isLoading}
      />
    </div>
  )
}
