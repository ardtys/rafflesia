"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { productSchema, type ProductFormValues } from "@/lib/validations/product"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LABELS } from "@/lib/constants"
import { Loader2, Package } from "lucide-react"
import { Product } from "@/types"
import { generateSKU } from "@/lib/utils"

interface ProductFormProps {
  defaultValues?: Partial<Product>
  onSubmit: (data: ProductFormValues) => void | Promise<void>
  onCancel?: () => void
  isLoading?: boolean
  mode?: "create" | "edit"
}

export function ProductForm({
  defaultValues,
  onSubmit,
  onCancel,
  isLoading = false,
  mode = "create",
}: ProductFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: defaultValues?.name || "",
      description: defaultValues?.description || "",
      category: defaultValues?.category,
      sku: defaultValues?.sku || "",
      price: defaultValues?.price || 0,
      costPrice: defaultValues?.costPrice,
      stock: defaultValues?.stock || 0,
      minStock: defaultValues?.minStock || 5,
      unit: defaultValues?.unit || "",
      isActive: defaultValues?.isActive ?? true,
    },
  })

  const category = watch("category")
  const isActive = watch("isActive")
  const price = watch("price")
  const costPrice = watch("costPrice")

  const handleGenerateSKU = () => {
    if (category) {
      setValue("sku", generateSKU(category))
    }
  }

  const profitMargin = costPrice && price ? ((price - costPrice) / costPrice * 100).toFixed(1) : null

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Package className="h-5 w-5" />
            Informasi Produk
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="name">
              Nama Produk <span className="text-red-500">*</span>
            </Label>
            <Input
              id="name"
              placeholder="Masukkan nama produk"
              {...register("name")}
              className={errors.name ? "border-red-500" : ""}
            />
            {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
          </div>

          <div className="space-y-2">
            <Label>
              Kategori <span className="text-red-500">*</span>
            </Label>
            <Select
              value={category}
              onValueChange={(value) => setValue("category", value as ProductFormValues["category"])}
            >
              <SelectTrigger className={errors.category ? "border-red-500" : ""}>
                <SelectValue placeholder="Pilih kategori" />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(LABELS.PRODUCT_CATEGORIES).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.category && <p className="text-sm text-red-500">{errors.category.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="sku">SKU</Label>
            <div className="flex gap-2">
              <Input
                id="sku"
                placeholder="Kode SKU"
                {...register("sku")}
                className={errors.sku ? "border-red-500" : ""}
              />
              <Button type="button" variant="outline" onClick={handleGenerateSKU} disabled={!category}>
                Generate
              </Button>
            </div>
            {errors.sku && <p className="text-sm text-red-500">{errors.sku.message}</p>}
          </div>

          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="description">Deskripsi</Label>
            <Textarea
              id="description"
              placeholder="Deskripsi produk (opsional)"
              rows={3}
              {...register("description")}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Harga & Stok</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="costPrice">Harga Modal</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                Rp
              </span>
              <Input
                id="costPrice"
                type="number"
                placeholder="0"
                className="pl-10"
                {...register("costPrice", { valueAsNumber: true })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="price">
              Harga Jual <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                Rp
              </span>
              <Input
                id="price"
                type="number"
                placeholder="0"
                className={`pl-10 ${errors.price ? "border-red-500" : ""}`}
                {...register("price", { valueAsNumber: true })}
              />
            </div>
            {errors.price && <p className="text-sm text-red-500">{errors.price.message}</p>}
            {profitMargin && (
              <p className="text-sm text-green-600">Margin: {profitMargin}%</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="unit">
              Satuan <span className="text-red-500">*</span>
            </Label>
            <Input
              id="unit"
              placeholder="pcs, botol, strip, dll"
              {...register("unit")}
              className={errors.unit ? "border-red-500" : ""}
            />
            {errors.unit && <p className="text-sm text-red-500">{errors.unit.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="stock">
              Stok Saat Ini <span className="text-red-500">*</span>
            </Label>
            <Input
              id="stock"
              type="number"
              placeholder="0"
              {...register("stock", { valueAsNumber: true })}
              className={errors.stock ? "border-red-500" : ""}
            />
            {errors.stock && <p className="text-sm text-red-500">{errors.stock.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="minStock">
              Stok Minimum <span className="text-red-500">*</span>
            </Label>
            <Input
              id="minStock"
              type="number"
              placeholder="5"
              {...register("minStock", { valueAsNumber: true })}
              className={errors.minStock ? "border-red-500" : ""}
            />
            {errors.minStock && <p className="text-sm text-red-500">{errors.minStock.message}</p>}
            <p className="text-sm text-muted-foreground">
              Notifikasi saat stok di bawah nilai ini
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center space-x-3">
            <Checkbox
              id="isActive"
              checked={isActive}
              onCheckedChange={(checked) => setValue("isActive", !!checked)}
            />
            <div className="space-y-1">
              <Label htmlFor="isActive" className="cursor-pointer font-normal">
                Produk Aktif
              </Label>
              <p className="text-sm text-muted-foreground">
                Produk yang tidak aktif tidak akan ditampilkan di kasir
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex justify-end gap-4">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading}>
            Batal
          </Button>
        )}
        <Button type="submit" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Menyimpan...
            </>
          ) : mode === "create" ? (
            "Simpan Produk"
          ) : (
            "Update Produk"
          )}
        </Button>
      </div>
    </form>
  )
}
