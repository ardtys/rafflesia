"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { usePractitioners } from "@/hooks/use-practitioners"
import { useToast } from "@/hooks/use-toast"
import { PractitionerForm } from "@/components/forms/practitioner-form"
import { PageHeader } from "@/components/decorative"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import type { PractitionerFormValues } from "@/lib/validations/practitioner"

export default function TambahPractitionerPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const { addPractitioner } = usePractitioners()

  const handleSubmit = async (data: PractitionerFormValues) => {
    setIsLoading(true)
    try {
      addPractitioner({
        name: data.name,
        email: data.email || undefined,
        phone: data.phone,
        specializations: data.specializations,
        licenseNumber: data.licenseNumber || undefined,
        schedule: data.schedule?.map(s => ({
          ...s,
          clinicId: 'cln_001', // Will be set by store
        })) || [],
        isActive: data.isActive,
      })

      toast({
        title: "Berhasil",
        description: "Praktisi berhasil ditambahkan",
        variant: "success",
      })

      router.push("/praktisi")
    } catch {
      toast({
        title: "Gagal",
        description: "Terjadi kesalahan saat menambahkan praktisi",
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
          title="Tambah Praktisi Baru"
          subtitle="Daftarkan praktisi/terapis baru ke klinik"
        />
      </div>

      <PractitionerForm
        onSubmit={handleSubmit}
        onCancel={() => router.back()}
        isLoading={isLoading}
        mode="create"
      />
    </div>
  )
}
