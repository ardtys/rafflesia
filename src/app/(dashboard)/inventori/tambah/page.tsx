"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { useInventory } from "@/hooks/use-inventory"
import { useToast } from "@/hooks/use-toast"
import { ProductForm } from "@/components/forms/product-form"
import { PageHeader } from "@/components/decorative"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import type { ProductFormValues } from "@/lib/validations/product"

export default function TambahProductPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const { addProduct } = useInventory()

  const handleSubmit = async (data: ProductFormValues) => {
    setIsLoading(true)
    try {
      addProduct({
        name: data.name,
        description: data.description,
        category: data.category,
        sku: data.sku,
        price: data.price,
        costPrice: data.costPrice,
        stock: data.stock,
        minStock: data.minStock,
        unit: data.unit,
        isActive: data.isActive,
      })

      toast({
        title: "Berhasil",
        description: "Produk berhasil ditambahkan",
        variant: "success",
      })

      router.push("/inventori")
    } catch {
      toast({
        title: "Gagal",
        description: "Terjadi kesalahan saat menambahkan produk",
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
          title="Tambah Produk Baru"
          subtitle="Tambahkan produk baru ke inventori"
        />
      </div>

      <ProductForm
        onSubmit={handleSubmit}
        onCancel={() => router.back()}
        isLoading={isLoading}
        mode="create"
      />
    </div>
  )
}
