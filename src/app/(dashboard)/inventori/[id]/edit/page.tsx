"use client"

import { useParams, useRouter } from "next/navigation"
import { useState } from "react"
import { useInventory } from "@/hooks/use-inventory"
import { useToast } from "@/hooks/use-toast"
import { ProductForm } from "@/components/forms/product-form"
import { PageHeader } from "@/components/decorative"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import type { ProductFormValues } from "@/lib/validations/product"

export default function EditProductPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const productId = params.id as string
  const { products, updateProduct } = useInventory()
  const product = products.find((p) => p.id === productId)

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <p className="text-muted-foreground">Produk tidak ditemukan</p>
        <Button variant="outline" className="mt-4" onClick={() => router.back()}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Kembali
        </Button>
      </div>
    )
  }

  const handleSubmit = async (data: ProductFormValues) => {
    setIsLoading(true)
    try {
      updateProduct(productId, {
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
        description: "Produk berhasil diperbarui",
        variant: "success",
      })

      router.push(`/inventori/${productId}`)
    } catch {
      toast({
        title: "Gagal",
        description: "Terjadi kesalahan saat memperbarui produk",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const defaultValues: ProductFormValues = {
    name: product.name,
    description: product.description || "",
    category: product.category,
    sku: product.sku,
    price: product.price,
    costPrice: product.costPrice,
    stock: product.stock,
    minStock: product.minStock,
    unit: product.unit,
    isActive: product.isActive,
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <PageHeader
          title="Edit Produk"
          subtitle={`Perbarui informasi ${product.name}`}
        />
      </div>

      <ProductForm
        defaultValues={defaultValues}
        onSubmit={handleSubmit}
        onCancel={() => router.back()}
        isLoading={isLoading}
        mode="edit"
      />
    </div>
  )
}
