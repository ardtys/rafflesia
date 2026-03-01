"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { usePatients } from "@/hooks/use-patients"
import { useToast } from "@/hooks/use-toast"
import { PatientForm } from "@/components/forms/patient-form"
import { PageHeader } from "@/components/decorative"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import type { PatientFormValues } from "@/lib/validations/patient"

export default function TambahPasienPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const { addPatient } = usePatients()

  const handleSubmit = async (data: PatientFormValues) => {
    setIsLoading(true)
    try {
      addPatient({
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
        description: "Pasien baru berhasil didaftarkan",
        variant: "success",
      })

      router.push("/pasien")
    } catch {
      toast({
        title: "Gagal",
        description: "Terjadi kesalahan saat mendaftarkan pasien",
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
          title="Tambah Pasien Baru"
          subtitle="Registrasi pasien baru ke klinik"
        />
      </div>

      <PatientForm
        onSubmit={handleSubmit}
        onCancel={() => router.back()}
        isLoading={isLoading}
        mode="create"
      />
    </div>
  )
}
