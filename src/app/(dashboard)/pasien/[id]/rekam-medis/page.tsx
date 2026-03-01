"use client"

import { useParams, useRouter } from "next/navigation"
import { useState } from "react"
import { usePatients } from "@/hooks/use-patients"
import { useMedicalRecords } from "@/hooks/use-medical-records"
import { usePractitioners } from "@/hooks/use-practitioners"
import { useToast } from "@/hooks/use-toast"
import { PageHeader } from "@/components/decorative"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { LABELS } from "@/lib/constants"
import { formatDate } from "@/lib/utils"
import {
  ArrowLeft,
  Plus,
  FileText,
  Calendar,
  User,
  Stethoscope,
  Pill,
  Loader2,
} from "lucide-react"

export default function PatientMedicalRecordsPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const patientId = params.id as string

  const { patients } = usePatients()
  const { getMedicalRecordsByPatient, addMedicalRecord } = useMedicalRecords()
  const { practitioners } = usePractitioners()

  const patient = patients.find((p) => p.id === patientId)
  const medicalRecords = getMedicalRecordsByPatient(patientId)

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    practitionerId: "",
    chiefComplaint: "",
    symptoms: "",
    diagnosis: "",
    treatment: "",
    medications: "",
    notes: "",
    severity: "mild",
    followUpDate: "",
  })

  if (!patient) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <p className="text-muted-foreground">Pasien tidak ditemukan</p>
        <Button variant="outline" className="mt-4" onClick={() => router.back()}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Kembali
        </Button>
      </div>
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const practitioner = practitioners.find((p) => p.id === formData.practitionerId)

      const symptomsArray = formData.symptoms
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .map((name, idx) => ({ id: `sym_${Date.now()}_${idx}`, name }))

      // Build notes with chief complaint and treatment info
      const notesContent = [
        `Keluhan: ${formData.chiefComplaint}`,
        `Tindakan: ${formData.treatment}`,
        `Tingkat: ${formData.severity}`,
        formData.notes ? `Catatan: ${formData.notes}` : '',
      ].filter(Boolean).join('\n')

      addMedicalRecord({
        patientId,
        practitionerId: formData.practitionerId,
        serviceType: 'klinik_umum',
        visitDate: new Date(),
        symptoms: symptomsArray,
        diagnosis: formData.diagnosis,
        prescriptions: formData.medications.split(",").map((m, idx) => ({
          id: `presc_${Date.now()}_${idx}`,
          medicineId: `med_${idx}`,
          medicineName: m.trim(),
          dosage: '-',
          frequency: '-',
          duration: '-',
          notes: '',
        })).filter(p => p.medicineName),
        procedures: [],
        recommendations: formData.treatment,
        notes: notesContent,
        followUpDate: formData.followUpDate ? new Date(formData.followUpDate) : undefined,
      })

      toast({
        title: "Berhasil",
        description: "Rekam medis berhasil ditambahkan",
        variant: "success",
      })

      setIsDialogOpen(false)
      setFormData({
        practitionerId: "",
        chiefComplaint: "",
        symptoms: "",
        diagnosis: "",
        treatment: "",
        medications: "",
        notes: "",
        severity: "mild",
        followUpDate: "",
      })
    } catch {
      toast({
        title: "Gagal",
        description: "Terjadi kesalahan saat menambahkan rekam medis",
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
          title="Rekam Medis"
          subtitle={`Riwayat medis ${patient.name}`}
        />
      </div>

      {/* Patient Info Card */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-foreground">
              {patient.name.charAt(0)}
            </div>
            <div>
              <p className="font-medium">{patient.name}</p>
              <p className="text-sm text-muted-foreground">
                NIK: {patient.nik} • {LABELS.GENDER[patient.gender]}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Add Record Dialog */}
      <div className="flex justify-end">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Tambah Rekam Medis
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Tambah Rekam Medis</DialogTitle>
              <DialogDescription>
                Catat hasil pemeriksaan dan diagnosis pasien
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="practitioner">Praktisi</Label>
                  <Select
                    value={formData.practitionerId}
                    onValueChange={(value) =>
                      setFormData((prev) => ({ ...prev, practitionerId: value }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih praktisi" />
                    </SelectTrigger>
                    <SelectContent>
                      {practitioners.filter((p) => p.isActive).map((p) => (
                        <SelectItem key={p.id} value={p.id}>
                          {p.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="severity">Tingkat Keparahan</Label>
                  <Select
                    value={formData.severity}
                    onValueChange={(value: string) =>
                      setFormData((prev) => ({ ...prev, severity: value }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mild">Ringan</SelectItem>
                      <SelectItem value="moderate">Sedang</SelectItem>
                      <SelectItem value="severe">Parah</SelectItem>
                      <SelectItem value="critical">Kritis</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="chiefComplaint">Keluhan Utama</Label>
                <Input
                  id="chiefComplaint"
                  value={formData.chiefComplaint}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, chiefComplaint: e.target.value }))
                  }
                  placeholder="Keluhan utama pasien"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="symptoms">Gejala (pisahkan dengan koma)</Label>
                <Input
                  id="symptoms"
                  value={formData.symptoms}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, symptoms: e.target.value }))
                  }
                  placeholder="Demam, batuk, nyeri kepala"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="diagnosis">Diagnosis</Label>
                <Textarea
                  id="diagnosis"
                  value={formData.diagnosis}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, diagnosis: e.target.value }))
                  }
                  placeholder="Diagnosis dokter"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="treatment">Tindakan/Pengobatan</Label>
                <Textarea
                  id="treatment"
                  value={formData.treatment}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, treatment: e.target.value }))
                  }
                  placeholder="Tindakan yang dilakukan"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="medications">Obat (pisahkan dengan koma)</Label>
                <Input
                  id="medications"
                  value={formData.medications}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, medications: e.target.value }))
                  }
                  placeholder="Paracetamol 500mg, Amoxicillin 500mg"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="followUpDate">Tanggal Kontrol (opsional)</Label>
                <Input
                  id="followUpDate"
                  type="date"
                  value={formData.followUpDate}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, followUpDate: e.target.value }))
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Catatan Tambahan (opsional)</Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, notes: e.target.value }))
                  }
                  placeholder="Catatan tambahan"
                />
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Batal
                </Button>
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Menyimpan...
                    </>
                  ) : (
                    "Simpan"
                  )}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Medical Records List */}
      {medicalRecords.length === 0 ? (
        <Card>
          <CardContent className="py-12">
            <div className="text-center">
              <FileText className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-medium">Belum Ada Rekam Medis</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Rekam medis pasien akan muncul di sini setelah pemeriksaan.
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {medicalRecords.map((record) => {
            const practitioner = practitioners.find(p => p.id === record.practitionerId)
            return (
              <Card key={record.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <FileText className="h-5 w-5" />
                        {record.diagnosis}
                      </CardTitle>
                      <CardDescription className="flex items-center gap-4 mt-1">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {formatDate(record.visitDate)}
                        </span>
                        <span className="flex items-center gap-1">
                          <User className="h-4 w-4" />
                          {practitioner?.name || 'Tidak diketahui'}
                        </span>
                      </CardDescription>
                    </div>
                    <Badge variant="outline">
                      {LABELS.SERVICE_TYPES[record.serviceType]}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {record.symptoms.length > 0 && (
                    <div>
                      <h4 className="text-sm font-medium">Gejala</h4>
                      <div className="mt-1 flex flex-wrap gap-1">
                        {record.symptoms.map((symptom) => (
                          <Badge key={symptom.id} variant="outline">
                            {symptom.name}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {record.recommendations && (
                    <div>
                      <h4 className="text-sm font-medium flex items-center gap-2">
                        <Stethoscope className="h-4 w-4" />
                        Rekomendasi
                      </h4>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {record.recommendations}
                      </p>
                    </div>
                  )}

                  {record.prescriptions.length > 0 && (
                    <div>
                      <h4 className="text-sm font-medium flex items-center gap-2">
                        <Pill className="h-4 w-4" />
                        Obat
                      </h4>
                      <div className="mt-1 flex flex-wrap gap-1">
                        {record.prescriptions.map((presc) => (
                          <Badge key={presc.id} variant="secondary">
                            {presc.medicineName}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {record.followUpDate && (
                    <div className="rounded-lg bg-muted p-3">
                      <p className="text-sm">
                        <span className="font-medium">Jadwal Kontrol:</span>{" "}
                      {formatDate(record.followUpDate)}
                    </p>
                  </div>
                )}

                  {record.notes && (
                    <div className="rounded-lg border p-3">
                      <p className="text-sm text-muted-foreground whitespace-pre-line">{record.notes}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
