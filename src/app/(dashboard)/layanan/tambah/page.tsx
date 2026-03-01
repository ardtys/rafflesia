"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { useServices } from "@/hooks/use-services"
import { usePractitioners } from "@/hooks/use-practitioners"
import { useToast } from "@/hooks/use-toast"
import { ServiceForm } from "@/components/forms/service-form"
import { PageHeader } from "@/components/decorative"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import type { ServiceFormValues } from "@/lib/validations/service"

export default function TambahServicePage() {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const { addService } = useServices()
  const { activePractitioners } = usePractitioners()

  const handleSubmit = async (data: ServiceFormValues) => {
    setIsLoading(true)
    try {
      addService({
        name: data.name,
        description: data.description,
        serviceType: data.serviceType,
        duration: data.duration,
        price: data.price,
        practitionerIds: data.practitionerIds,
        isActive: data.isActive,
      })

      toast({
        title: "Berhasil",
        description: "Layanan berhasil ditambahkan",
        variant: "success",
      })

      router.push("/layanan")
    } catch {
      toast({
        title: "Gagal",
        description: "Terjadi kesalahan saat menambahkan layanan",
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
          title="Tambah Layanan Baru"
          subtitle="Tambahkan layanan baru yang ditawarkan klinik"
        />
      </div>

      <ServiceForm
        practitioners={activePractitioners}
        onSubmit={handleSubmit}
        onCancel={() => router.back()}
        isLoading={isLoading}
        mode="create"
      />
    </div>
  )
}
