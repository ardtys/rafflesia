"use client"

import { useParams, useRouter } from "next/navigation"
import { usePractitioners } from "@/hooks/use-practitioners"
import { useAppointments } from "@/hooks/use-appointments"
import { useServices } from "@/hooks/use-services"
import { PageHeader } from "@/components/decorative"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LABELS } from "@/lib/constants"
import { formatDate } from "@/lib/utils"
import {
  ArrowLeft,
  Edit,
  Phone,
  Mail,
  Calendar,
  Clock,
  Stethoscope,
  CheckCircle,
} from "lucide-react"

export default function PractitionerDetailPage() {
  const params = useParams()
  const router = useRouter()
  const practitionerId = params.id as string

  const { practitioners } = usePractitioners()
  const { appointments } = useAppointments()
  const { services } = useServices()

  const practitioner = practitioners.find((p) => p.id === practitionerId)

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

  // Get practitioner's appointments
  const practitionerAppointments = appointments.filter(
    (a) => a.practitionerId === practitionerId
  )
  const completedAppointments = practitionerAppointments.filter(
    (a) => a.status === "selesai"
  )
  const upcomingAppointments = practitionerAppointments.filter(
    (a) => a.status === "terjadwal"
  )

  // Get practitioner's services
  const practitionerServices = services.filter((s) =>
    s.practitionerIds.includes(practitionerId)
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <PageHeader
          title="Detail Praktisi"
          subtitle="Informasi lengkap praktisi"
        />
      </div>

      {/* Profile Card */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                {practitioner.name.charAt(0)}
              </div>
              <div>
                <CardTitle className="text-xl">{practitioner.name}</CardTitle>
                <CardDescription className="flex items-center gap-2 mt-1">
                  {practitioner.licenseNumber && (
                    <span>SIP: {practitioner.licenseNumber}</span>
                  )}
                </CardDescription>
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant={practitioner.isActive ? "default" : "secondary"}>
                    {practitioner.isActive ? "Aktif" : "Tidak Aktif"}
                  </Badge>
                </div>
              </div>
            </div>
            <Button onClick={() => router.push(`/praktisi/${practitionerId}/edit`)}>
              <Edit className="mr-2 h-4 w-4" />
              Edit
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-2 text-sm">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span>{practitioner.phone}</span>
            </div>
            {practitioner.email && (
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span>{practitioner.email}</span>
              </div>
            )}
          </div>

          <div className="mt-4">
            <h4 className="text-sm font-medium mb-2">Spesialisasi</h4>
            <div className="flex flex-wrap gap-2">
              {practitioner.specializations.map((spec) => (
                <Badge key={spec} variant="outline">
                  {spec}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              <div>
                <p className="text-2xl font-bold">{practitionerAppointments.length}</p>
                <p className="text-sm text-muted-foreground">Total Appointment</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-2xl font-bold">{completedAppointments.length}</p>
                <p className="text-sm text-muted-foreground">Selesai</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-blue-500" />
              <div>
                <p className="text-2xl font-bold">{upcomingAppointments.length}</p>
                <p className="text-sm text-muted-foreground">Mendatang</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Stethoscope className="h-5 w-5 text-purple-500" />
              <div>
                <p className="text-2xl font-bold">{practitionerServices.length}</p>
                <p className="text-sm text-muted-foreground">Layanan</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="schedule" className="space-y-4">
        <TabsList>
          <TabsTrigger value="schedule">Jadwal</TabsTrigger>
          <TabsTrigger value="services">Layanan</TabsTrigger>
          <TabsTrigger value="appointments">Riwayat Appointment</TabsTrigger>
        </TabsList>

        <TabsContent value="schedule" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Jadwal Praktik</CardTitle>
                <Button
                  variant="outline"
                  onClick={() => router.push(`/praktisi/${practitionerId}/jadwal`)}
                >
                  <Edit className="mr-2 h-4 w-4" />
                  Kelola Jadwal
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {practitioner.schedule.length === 0 ? (
                <p className="text-center text-muted-foreground py-4">
                  Belum ada jadwal yang diatur
                </p>
              ) : (
                <div className="space-y-2">
                  {practitioner.schedule.map((schedule, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between rounded-lg border p-3"
                    >
                      <div className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <span className="font-medium">
                          {LABELS.DAYS[schedule.day]}
                        </span>
                      </div>
                      <span className="text-sm">
                        {schedule.startTime} - {schedule.endTime}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="services" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Layanan yang Ditangani</CardTitle>
            </CardHeader>
            <CardContent>
              {practitionerServices.length === 0 ? (
                <p className="text-center text-muted-foreground py-4">
                  Belum ada layanan yang ditugaskan
                </p>
              ) : (
                <div className="space-y-3">
                  {practitionerServices.map((service) => (
                    <div
                      key={service.id}
                      className="flex items-center justify-between rounded-lg border p-4"
                    >
                      <div>
                        <p className="font-medium">{service.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {LABELS.SERVICE_TYPES[service.serviceType]} • {service.duration} menit
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">
                          Rp {service.price.toLocaleString("id-ID")}
                        </p>
                        <Badge variant={service.isActive ? "default" : "secondary"}>
                          {service.isActive ? "Aktif" : "Tidak Aktif"}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appointments" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Riwayat Appointment</CardTitle>
            </CardHeader>
            <CardContent>
              {practitionerAppointments.length === 0 ? (
                <p className="text-center text-muted-foreground py-4">
                  Belum ada appointment
                </p>
              ) : (
                <div className="space-y-3">
                  {practitionerAppointments.slice(0, 10).map((appointment) => (
                    <div
                      key={appointment.id}
                      className="flex items-center justify-between rounded-lg border p-4"
                    >
                      <div>
                        <p className="font-medium">{appointment.patientName}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatDate(appointment.date)} • {appointment.startTime} - {appointment.endTime}
                        </p>
                      </div>
                      <Badge variant={
                        appointment.status === "selesai" ? "default" :
                        appointment.status === "dibatalkan" ? "destructive" :
                        "secondary"
                      }>
                        {LABELS.APPOINTMENT_STATUS[appointment.status]}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
