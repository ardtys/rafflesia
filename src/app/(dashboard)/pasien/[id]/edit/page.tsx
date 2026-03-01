"use client"

import { useParams, useRouter } from "next/navigation"
import { useState } from "react"
import { usePatient } from "@/hooks/use-patients"
import { useToast } from "@/hooks/use-toast"
import { PatientForm } from "@/components/forms/patient-form"
import { PageHeader } from "@/components/decorative"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import type { PatientFormValues } from "@/lib/validations/patient"

export default function EditPatientPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const patientId = params.id as string
  const { patient, updatePatient } = usePatient(patientId)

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

  const handleSubmit = async (data: PatientFormValues) => {
    setIsLoading(true)
    try {
      updatePatient({
        nik: data.nik,
        name: data.name,
        birthDate: data.birthDate,
        gender: data.gender,
        phone: data.phone,
        address: data.address,
        bloodType: data.bloodType,
        allergies: data.allergies,
        emergencyContact: data.emergencyContactName
          ? {
              name: data.emergencyContactName,
              phone: data.emergencyContactPhone || "",
              relation: data.emergencyContactRelation || "",
            }
          : undefined,
        consentSharing: data.consentSharing,
      })

      toast({
        title: "Berhasil",
        description: "Data pasien berhasil diperbarui",
        variant: "success",
      })

      router.push(`/pasien/${patientId}`)
    } catch {
      toast({
        title: "Gagal",
        description: "Terjadi kesalahan saat memperbarui data pasien",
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
          title="Edit Pasien"
          subtitle={`Ubah data pasien ${patient.name}`}
        />
      </div>

      <PatientForm
        defaultValues={patient}
        onSubmit={handleSubmit}
        onCancel={() => router.back()}
        isLoading={isLoading}
        mode="edit"
      />
    </div>
  )
}
