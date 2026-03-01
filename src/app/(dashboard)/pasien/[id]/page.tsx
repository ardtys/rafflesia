"use client"

import { useParams, useRouter } from "next/navigation"
import { usePatient } from "@/hooks/use-patients"
import { useMedicalRecords } from "@/hooks/use-medical-records"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PageHeader } from "@/components/decorative"
import { LABELS } from "@/lib/constants"
import { formatDate, formatCurrency, calculateAge, getInitials } from "@/lib/utils"
import {
  ArrowLeft,
  Edit,
  Phone,
  MapPin,
  Calendar,
  Droplets,
  AlertTriangle,
  Shield,
  User,
  FileText,
  Receipt,
  Clock,
} from "lucide-react"
import Link from "next/link"

export default function PatientDetailPage() {
  const params = useParams()
  const router = useRouter()
  const patientId = params.id as string

  const { patient, medicalRecords, appointments, transactions } = usePatient(patientId)
  const { records } = useMedicalRecords(patientId)

  if (!patient) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold">Pasien tidak ditemukan</h2>
          <p className="mt-2 text-muted-foreground">
            Data pasien dengan ID tersebut tidak ditemukan
          </p>
          <Button className="mt-4" onClick={() => router.push("/pasien")}>
            Kembali ke Daftar Pasien
          </Button>
        </div>
      </div>
    )
  }

  const age = calculateAge(patient.birthDate)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <PageHeader
            title={patient.name}
            subtitle={`NIK: ${patient.nik}`}
          />
        </div>
        <Link href={`/pasien/${patient.id}/edit`}>
          <Button>
            <Edit className="mr-2 h-4 w-4" />
            Edit Pasien
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - Patient Info */}
        <div className="space-y-6">
          {/* Profile Card */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <Avatar className="h-24 w-24">
                  <AvatarFallback className="text-2xl bg-coral-100 text-coral-700">
                    {getInitials(patient.name)}
                  </AvatarFallback>
                </Avatar>
                <h2 className="mt-4 text-xl font-semibold">{patient.name}</h2>
                <p className="text-muted-foreground">
                  {LABELS.GENDER[patient.gender]}, {age} tahun
                </p>
                <div className="mt-4 flex gap-2">
                  <Badge variant={patient.consentSharing ? "default" : "secondary"}>
                    <Shield className="mr-1 h-3 w-3" />
                    {patient.consentSharing ? "Consent Diberikan" : "Tanpa Consent"}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Informasi Kontak</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">{patient.phone}</p>
                  <p className="text-sm text-muted-foreground">No. Telepon</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">{patient.address}</p>
                  <p className="text-sm text-muted-foreground">Alamat</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="mt-0.5 h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">{formatDate(patient.birthDate, "long")}</p>
                  <p className="text-sm text-muted-foreground">Tanggal Lahir</p>
                </div>
              </div>
              {patient.bloodType && (
                <div className="flex items-start gap-3">
                  <Droplets className="mt-0.5 h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Golongan {patient.bloodType}</p>
                    <p className="text-sm text-muted-foreground">Golongan Darah</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Allergies */}
          {patient.allergies.length > 0 && (
            <Card className="border-red-200 bg-red-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg text-red-700">
                  <AlertTriangle className="h-5 w-5" />
                  Alergi
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {patient.allergies.map((allergy) => (
                    <Badge key={allergy} variant="destructive">
                      {allergy}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Emergency Contact */}
          {patient.emergencyContact && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Kontak Darurat</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-3">
                  <User className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{patient.emergencyContact.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {patient.emergencyContact.relation}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-muted-foreground" />
                  <p>{patient.emergencyContact.phone}</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right Column - Tabs */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="records">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="records" className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Rekam Medis
              </TabsTrigger>
              <TabsTrigger value="appointments" className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Appointment
              </TabsTrigger>
              <TabsTrigger value="transactions" className="flex items-center gap-2">
                <Receipt className="h-4 w-4" />
                Transaksi
              </TabsTrigger>
            </TabsList>

            <TabsContent value="records" className="mt-6 space-y-4">
              {records.length === 0 ? (
                <Card>
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <FileText className="h-12 w-12 text-muted-foreground" />
                    <h3 className="mt-4 text-lg font-medium">Belum Ada Rekam Medis</h3>
                    <p className="mt-2 text-muted-foreground">
                      Pasien ini belum memiliki riwayat rekam medis
                    </p>
                  </CardContent>
                </Card>
              ) : (
                records.map((record) => (
                  <Card key={record.id}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg">
                            {LABELS.SERVICE_TYPES[record.serviceType]}
                          </CardTitle>
                          <p className="text-sm text-muted-foreground">
                            {formatDate(record.visitDate, "long")}
                          </p>
                        </div>
                        <Badge>{record.serviceType}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Diagnosis</p>
                        <p>{record.diagnosis}</p>
                      </div>
                      {record.symptoms.length > 0 && (
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Gejala</p>
                          <div className="mt-1 flex flex-wrap gap-1">
                            {record.symptoms.map((symptom) => (
                              <Badge key={symptom.id} variant="outline">
                                {symptom.name}
                                {symptom.severity && ` (${LABELS.SEVERITY[symptom.severity]})`}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Rekomendasi</p>
                        <p>{record.recommendations}</p>
                      </div>
                      {record.followUpDate && (
                        <div className="flex items-center gap-2 text-sm text-orange-600">
                          <Clock className="h-4 w-4" />
                          Kontrol: {formatDate(record.followUpDate)}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))
              )}
            </TabsContent>

            <TabsContent value="appointments" className="mt-6 space-y-4">
              {appointments.length === 0 ? (
                <Card>
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <Calendar className="h-12 w-12 text-muted-foreground" />
                    <h3 className="mt-4 text-lg font-medium">Belum Ada Appointment</h3>
                    <p className="mt-2 text-muted-foreground">
                      Pasien ini belum memiliki riwayat appointment
                    </p>
                    <Link href="/appointment/tambah" className="mt-4">
                      <Button>Buat Appointment</Button>
                    </Link>
                  </CardContent>
                </Card>
              ) : (
                appointments.map((apt) => (
                  <Card key={apt.id}>
                    <CardContent className="flex items-center justify-between py-4">
                      <div>
                        <p className="font-medium">{apt.serviceName}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatDate(apt.date)} | {apt.startTime} - {apt.endTime}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Praktisi: {apt.practitionerName}
                        </p>
                      </div>
                      <Badge
                        variant={
                          apt.status === "selesai"
                            ? "default"
                            : apt.status === "dibatalkan"
                            ? "destructive"
                            : "secondary"
                        }
                      >
                        {LABELS.APPOINTMENT_STATUS[apt.status]}
                      </Badge>
                    </CardContent>
                  </Card>
                ))
              )}
            </TabsContent>

            <TabsContent value="transactions" className="mt-6 space-y-4">
              {transactions.length === 0 ? (
                <Card>
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <Receipt className="h-12 w-12 text-muted-foreground" />
                    <h3 className="mt-4 text-lg font-medium">Belum Ada Transaksi</h3>
                    <p className="mt-2 text-muted-foreground">
                      Pasien ini belum memiliki riwayat transaksi
                    </p>
                  </CardContent>
                </Card>
              ) : (
                transactions.map((tx) => (
                  <Card key={tx.id}>
                    <CardContent className="flex items-center justify-between py-4">
                      <div>
                        <p className="font-medium">{tx.invoiceNumber}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatDate(tx.createdAt)} | {tx.items.length} item
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{formatCurrency(tx.total)}</p>
                        <Badge
                          variant={tx.paymentStatus === "lunas" ? "default" : "destructive"}
                        >
                          {LABELS.PAYMENT_STATUS[tx.paymentStatus]}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
