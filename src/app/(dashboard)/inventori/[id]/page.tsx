"use client"

import { useParams, useRouter } from "next/navigation"
import { useInventory } from "@/hooks/use-inventory"
import { PageHeader } from "@/components/decorative"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { LABELS } from "@/lib/constants"
import { formatDate, formatCurrency } from "@/lib/utils"
import {
  ArrowLeft,
  Edit,
  Package,
  DollarSign,
  AlertTriangle,
  TrendingUp,
  Hash,
  Calendar,
} from "lucide-react"

export default function ProductDetailPage() {
  const params = useParams()
  const router = useRouter()
  const productId = params.id as string

  const { products } = useInventory()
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

  const isLowStock = product.stock <= product.minStock
  const costPrice = product.costPrice ?? 0
  const profitMargin = costPrice > 0
    ? ((product.price - costPrice) / costPrice * 100).toFixed(1)
    : 0

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <PageHeader
          title="Detail Produk"
          subtitle="Informasi lengkap produk inventori"
        />
      </div>

      {/* Product Header */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-primary/10">
                <Package className="h-8 w-8 text-primary" />
              </div>
              <div>
                <CardTitle className="text-xl">{product.name}</CardTitle>
                <CardDescription className="flex items-center gap-2 mt-1">
                  <Hash className="h-4 w-4" />
                  SKU: {product.sku}
                </CardDescription>
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant="outline">
                    {LABELS.PRODUCT_CATEGORIES[product.category]}
                  </Badge>
                  <Badge variant={product.isActive ? "default" : "secondary"}>
                    {product.isActive ? "Aktif" : "Tidak Aktif"}
                  </Badge>
                  {isLowStock && (
                    <Badge variant="destructive">
                      <AlertTriangle className="mr-1 h-3 w-3" />
                      Stok Rendah
                    </Badge>
                  )}
                </div>
              </div>
            </div>
            <Button onClick={() => router.push(`/inventori/${productId}/edit`)}>
              <Edit className="mr-2 h-4 w-4" />
              Edit
            </Button>
          </div>
        </CardHeader>
        {product.description && (
          <CardContent>
            <p className="text-muted-foreground">{product.description}</p>
          </CardContent>
        )}
      </Card>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Package className="h-5 w-5 text-primary" />
              <div>
                <p className="text-2xl font-bold">
                  {product.stock} {product.unit}
                </p>
                <p className="text-sm text-muted-foreground">Stok Saat Ini</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <AlertTriangle className={`h-5 w-5 ${isLowStock ? 'text-destructive' : 'text-muted-foreground'}`} />
              <div>
                <p className="text-2xl font-bold">
                  {product.minStock} {product.unit}
                </p>
                <p className="text-sm text-muted-foreground">Stok Minimum</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-2xl font-bold">
                  {formatCurrency(product.price)}
                </p>
                <p className="text-sm text-muted-foreground">Harga Jual</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-500" />
              <div>
                <p className="text-2xl font-bold">{profitMargin}%</p>
                <p className="text-sm text-muted-foreground">Margin Keuntungan</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pricing Details */}
      <Card>
        <CardHeader>
          <CardTitle>Detail Harga</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border p-4">
              <p className="text-sm text-muted-foreground">Harga Modal</p>
              <p className="text-xl font-bold mt-1">
                {formatCurrency(costPrice)}
              </p>
            </div>
            <div className="rounded-lg border p-4">
              <p className="text-sm text-muted-foreground">Harga Jual</p>
              <p className="text-xl font-bold mt-1">
                {formatCurrency(product.price)}
              </p>
            </div>
            <div className="rounded-lg border p-4">
              <p className="text-sm text-muted-foreground">Keuntungan per Unit</p>
              <p className="text-xl font-bold mt-1 text-green-600">
                {formatCurrency(product.price - costPrice)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stock Info */}
      <Card>
        <CardHeader>
          <CardTitle>Informasi Stok</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border p-4">
              <p className="text-sm text-muted-foreground">Nilai Stok (Modal)</p>
              <p className="text-xl font-bold mt-1">
                {formatCurrency(product.stock * costPrice)}
              </p>
            </div>
            <div className="rounded-lg border p-4">
              <p className="text-sm text-muted-foreground">Nilai Stok (Jual)</p>
              <p className="text-xl font-bold mt-1">
                {formatCurrency(product.stock * product.price)}
              </p>
            </div>
          </div>

          {/* Stock Progress Bar */}
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm mb-2">
              <span>Level Stok</span>
              <span className={isLowStock ? "text-destructive font-medium" : ""}>
                {product.stock} / {product.minStock * 3} (target)
              </span>
            </div>
            <div className="h-2 rounded-full bg-secondary">
              <div
                className={`h-2 rounded-full ${
                  isLowStock ? "bg-destructive" : "bg-primary"
                }`}
                style={{
                  width: `${Math.min((product.stock / (product.minStock * 3)) * 100, 100)}%`,
                }}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Timestamps */}
      <Card>
        <CardHeader>
          <CardTitle>Informasi Sistem</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Ditambahkan:</span>
              <span>{formatDate(product.createdAt)}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Terakhir diperbarui:</span>
              <span>{formatDate(product.updatedAt)}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
