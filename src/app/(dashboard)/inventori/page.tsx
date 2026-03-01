"use client"

import { useState } from "react"
import Link from "next/link"
import { mockProducts } from "@/data"
import { formatCurrency } from "@/lib/utils"
import { LABELS } from "@/lib/constants"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Plus, Search, MoreHorizontal, Eye, Edit, AlertTriangle, Package, Layers } from "lucide-react"
import { PageHeader } from "@/components/decorative"
import { StatCard, StatGroup } from "@/components/stat-card"
import { EmptyProducts, EmptySearch } from "@/components/empty-states"

export default function InventoriPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState<string>("all")

  const filteredProducts = mockProducts.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku?.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = categoryFilter === "all" || product.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  const lowStockCount = mockProducts.filter(p => p.stock <= p.minStock).length
  const categories = Array.from(new Set(mockProducts.map(p => p.category))).length

  const getStockBadge = (stock: number, minStock: number) => {
    if (stock <= 0) return <Badge variant="destructive">Habis</Badge>
    if (stock <= minStock) return <Badge className="bg-amber-500 hover:bg-amber-600">Menipis</Badge>
    return <Badge className="bg-green-500 hover:bg-green-600">Tersedia</Badge>
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <PageHeader
        title="Inventori"
        description="Kelola stok obat dan produk herbal"
      >
        <Button asChild className="bg-coral-500 hover:bg-coral-600">
          <Link href="/inventori/tambah">
            <Plus className="mr-2 h-4 w-4" />
            Tambah Produk
          </Link>
        </Button>
      </PageHeader>

      {/* Stats */}
      <StatGroup columns={3}>
        <StatCard
          title="Total Produk"
          value={mockProducts.length}
          icon={Package}
          variant="coral"
        />
        <StatCard
          title="Stok Menipis"
          value={lowStockCount}
          icon={AlertTriangle}
          variant="warning"
          description={lowStockCount > 0 ? "Perlu restock segera" : "Semua stok aman"}
        />
        <StatCard
          title="Kategori"
          value={categories}
          icon={Layers}
          variant="forest"
        />
      </StatGroup>

      {/* Search & Filter */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Cari nama produk atau SKU..."
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {["all", "obat", "herbal", "alat_kesehatan", "lainnya"].map((cat) => (
                <Button
                  key={cat}
                  variant={categoryFilter === cat ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCategoryFilter(cat)}
                  className={categoryFilter === cat ? "bg-coral-500 hover:bg-coral-600" : "border-gray-200 hover:border-coral-200 hover:bg-coral-50 hover:text-coral-700"}
                >
                  {cat === "all" ? "Semua" : LABELS.PRODUCT_CATEGORIES[cat as keyof typeof LABELS.PRODUCT_CATEGORIES]}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>Daftar Produk</CardTitle>
          <CardDescription>
            Menampilkan {filteredProducts.length} produk
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Produk</TableHead>
                  <TableHead>Kategori</TableHead>
                  <TableHead>Harga</TableHead>
                  <TableHead>Stok</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => (
                    <TableRow key={product.id} className="hover:bg-coral-50/30">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-coral-100">
                            <Package className="h-5 w-5 text-coral-600" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{product.name}</p>
                            {product.sku && (
                              <p className="text-sm text-muted-foreground font-mono">
                                {product.sku}
                              </p>
                            )}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="border-coral-200 text-coral-700">
                          {LABELS.PRODUCT_CATEGORIES[product.category]}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-semibold text-coral-600">
                        {formatCurrency(product.price)}
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <span className={product.stock <= product.minStock ? "text-amber-600 font-medium" : "text-gray-900"}>
                            {product.stock} {product.unit}
                          </span>
                          <div className="w-16 h-1.5 rounded-full bg-gray-100 overflow-hidden">
                            <div
                              className={`h-full rounded-full ${product.stock <= product.minStock ? "bg-amber-500" : "bg-green-500"}`}
                              style={{ width: `${Math.min((product.stock / (product.minStock * 3)) * 100, 100)}%` }}
                            />
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        {getStockBadge(product.stock, product.minStock)}
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem asChild>
                              <Link href={`/inventori/${product.id}`}>
                                <Eye className="mr-2 h-4 w-4" />
                                Lihat Detail
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                              <Link href={`/inventori/${product.id}/edit`}>
                                <Edit className="mr-2 h-4 w-4" />
                                Edit
                              </Link>
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                ) : mockProducts.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6}>
                      <EmptyProducts />
                    </TableCell>
                  </TableRow>
                ) : (
                  <TableRow>
                    <TableCell colSpan={6}>
                      <EmptySearch query={searchQuery} />
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
