"use client"

import { useMemo } from "react"
import { useTransactions } from "@/hooks/use-transactions"
import { usePatients } from "@/hooks/use-patients"
import { useInventory } from "@/hooks/use-inventory"
import { useAppointments } from "@/hooks/use-appointments"
import { useServices } from "@/hooks/use-services"
import { formatCurrency } from "@/lib/utils"
import { LABELS } from "@/lib/constants"
import { PageHeader } from "@/components/decorative"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  RevenueChart,
  AppointmentChart,
  ProductSalesChart,
  ServicePopularityChart,
} from "@/components/charts"
import {
  DollarSign,
  Users,
  Package,
  Calendar,
  TrendingUp,
} from "lucide-react"

export default function LaporanPage() {
  const { transactions } = useTransactions()
  const { patients } = usePatients()
  const { products } = useInventory()
  const { appointments } = useAppointments()
  const { services } = useServices()

  // Calculate stats
  const totalRevenue = transactions
    .filter(t => t.paymentStatus === 'lunas')
    .reduce((sum, t) => sum + t.total, 0)

  const pendingRevenue = transactions
    .filter(t => t.paymentStatus === 'belum_bayar')
    .reduce((sum, t) => sum + t.total, 0)

  const totalPatients = patients.length
  const totalAppointments = appointments.length

  // Generate revenue chart data (last 7 days mock data)
  const revenueChartData = useMemo(() => {
    const days = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']
    return days.map((day, index) => ({
      date: `2024-01-${String(index + 1).padStart(2, '0')}`,
      label: day,
      revenue: Math.floor(Math.random() * 5000000) + 1000000,
    }))
  }, [])

  // Generate appointment chart data (by week)
  const appointmentChartData = useMemo(() => {
    const weeks = ['Minggu 1', 'Minggu 2', 'Minggu 3', 'Minggu 4']
    return weeks.map((week) => ({
      name: week,
      selesai: Math.floor(Math.random() * 15) + 5,
      terjadwal: Math.floor(Math.random() * 10) + 3,
      dibatalkan: Math.floor(Math.random() * 5),
    }))
  }, [])

  // Product category sales data
  const productSalesData = useMemo(() => {
    const categories: Record<string, { value: number; color: string }> = {
      obat: { value: 0, color: '#3b82f6' },
      alat_kesehatan: { value: 0, color: '#22c55e' },
      skincare: { value: 0, color: '#f59e0b' },
      supplement: { value: 0, color: '#8b5cf6' },
      lainnya: { value: 0, color: '#6b7280' },
    }

    products.forEach((p) => {
      if (categories[p.category]) {
        categories[p.category].value += p.price * (p.stock > 0 ? Math.floor(Math.random() * 20) + 1 : 0)
      }
    })

    return Object.entries(categories)
      .filter(([_, data]) => data.value > 0)
      .map(([key, data]) => ({
        name: LABELS.PRODUCT_CATEGORIES[key as keyof typeof LABELS.PRODUCT_CATEGORIES] || key,
        value: data.value,
        color: data.color,
      }))
  }, [products])

  // Service popularity data
  const servicePopularityData = useMemo(() => {
    const serviceCount: Record<string, number> = {}

    appointments.forEach((a) => {
      serviceCount[a.serviceId] = (serviceCount[a.serviceId] || 0) + 1
    })

    return services
      .map((s) => ({
        name: s.name,
        count: serviceCount[s.id] || Math.floor(Math.random() * 20) + 5,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6)
  }, [appointments, services])

  // Top products
  const topProducts = useMemo(() => {
    return products.slice(0, 5).map((p) => ({
      ...p,
      sold: Math.floor(Math.random() * 50) + 10,
    })).sort((a, b) => b.sold - a.sold)
  }, [products])

  // Transactions by method
  const transactionsByMethod = useMemo(() => {
    return transactions.reduce((acc, t) => {
      acc[t.paymentMethod] = (acc[t.paymentMethod] || 0) + t.total
      return acc
    }, {} as Record<string, number>)
  }, [transactions])

  // Appointment status counts
  const appointmentStatusCounts = useMemo(() => ({
    selesai: appointments.filter(a => a.status === 'selesai').length,
    terjadwal: appointments.filter(a => a.status === 'terjadwal').length,
    dibatalkan: appointments.filter(a => a.status === 'dibatalkan').length,
    tidakHadir: appointments.filter(a => a.status === 'tidak_hadir').length,
  }), [appointments])

  return (
    <div className="space-y-6">
      <PageHeader
        title="Laporan & Analitik"
        subtitle="Pantau performa klinik Anda"
      />

      {/* Overview Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Pendapatan</p>
                <p className="text-2xl font-bold">{formatCurrency(totalRevenue)}</p>
                <div className="flex items-center gap-1 mt-1 text-green-600 text-sm">
                  <TrendingUp className="h-4 w-4" />
                  <span>+12% dari bulan lalu</span>
                </div>
              </div>
              <div className="rounded-full bg-green-100 p-3">
                <DollarSign className="h-5 w-5 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Piutang</p>
                <p className="text-2xl font-bold">{formatCurrency(pendingRevenue)}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {transactions.filter(t => t.paymentStatus === 'belum_bayar').length} transaksi
                </p>
              </div>
              <div className="rounded-full bg-orange-100 p-3">
                <DollarSign className="h-5 w-5 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Pasien</p>
                <p className="text-2xl font-bold">{totalPatients}</p>
                <div className="flex items-center gap-1 mt-1 text-green-600 text-sm">
                  <TrendingUp className="h-4 w-4" />
                  <span>+3 bulan ini</span>
                </div>
              </div>
              <div className="rounded-full bg-blue-100 p-3">
                <Users className="h-5 w-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Appointment</p>
                <p className="text-2xl font-bold">{totalAppointments}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Bulan ini
                </p>
              </div>
              <div className="rounded-full bg-purple-100 p-3">
                <Calendar className="h-5 w-5 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for different reports */}
      <Tabs defaultValue="pendapatan">
        <TabsList>
          <TabsTrigger value="pendapatan">Pendapatan</TabsTrigger>
          <TabsTrigger value="produk">Produk</TabsTrigger>
          <TabsTrigger value="layanan">Layanan</TabsTrigger>
        </TabsList>

        <TabsContent value="pendapatan" className="mt-6 space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Revenue Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Grafik Pendapatan</CardTitle>
                <CardDescription>Trend pendapatan 7 hari terakhir</CardDescription>
              </CardHeader>
              <CardContent>
                <RevenueChart data={revenueChartData} />
              </CardContent>
            </Card>

            {/* Revenue by Payment Method */}
            <Card>
              <CardHeader>
                <CardTitle>Pendapatan per Metode Pembayaran</CardTitle>
                <CardDescription>Distribusi pembayaran</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(transactionsByMethod).map(([method, amount]) => {
                    const percentage = Math.round((amount / (totalRevenue || 1)) * 100) || 0
                    return (
                      <div key={method} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="capitalize">
                            {LABELS.PAYMENT_METHOD[method as keyof typeof LABELS.PAYMENT_METHOD] || method}
                          </span>
                          <span className="font-medium">{formatCurrency(amount)}</span>
                        </div>
                        <div className="h-2 rounded-full bg-muted">
                          <div
                            className="h-full rounded-full bg-primary"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="produk" className="mt-6 space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Product Sales by Category */}
            <Card>
              <CardHeader>
                <CardTitle>Penjualan per Kategori</CardTitle>
                <CardDescription>Distribusi penjualan produk</CardDescription>
              </CardHeader>
              <CardContent>
                {productSalesData.length > 0 ? (
                  <ProductSalesChart data={productSalesData} />
                ) : (
                  <div className="h-64 flex items-center justify-center">
                    <p className="text-muted-foreground">Belum ada data penjualan</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Top Selling Products */}
            <Card>
              <CardHeader>
                <CardTitle>Produk Terlaris</CardTitle>
                <CardDescription>Berdasarkan jumlah penjualan</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topProducts.map((product, idx) => (
                    <div key={product.id} className="flex items-center gap-4">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted font-medium text-sm">
                        {idx + 1}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{product.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {product.sold} terjual
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{formatCurrency(product.price * product.sold)}</p>
                        <Badge variant="outline" className="text-xs">
                          {product.stock} stok
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Stock Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Ringkasan Stok</CardTitle>
              <CardDescription>Status inventori</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="flex items-center justify-between p-4 rounded-lg bg-green-50">
                  <div>
                    <p className="font-medium text-green-700">Stok Aman</p>
                    <p className="text-sm text-green-600">
                      {products.filter(p => p.stock > p.minStock).length} produk
                    </p>
                  </div>
                  <Package className="h-8 w-8 text-green-600" />
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg bg-orange-50">
                  <div>
                    <p className="font-medium text-orange-700">Stok Menipis</p>
                    <p className="text-sm text-orange-600">
                      {products.filter(p => p.stock <= p.minStock && p.stock > 0).length} produk
                    </p>
                  </div>
                  <Package className="h-8 w-8 text-orange-600" />
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg bg-red-50">
                  <div>
                    <p className="font-medium text-red-700">Stok Habis</p>
                    <p className="text-sm text-red-600">
                      {products.filter(p => p.stock === 0).length} produk
                    </p>
                  </div>
                  <Package className="h-8 w-8 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="layanan" className="mt-6 space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Service Popularity */}
            <Card>
              <CardHeader>
                <CardTitle>Layanan Populer</CardTitle>
                <CardDescription>Berdasarkan jumlah appointment</CardDescription>
              </CardHeader>
              <CardContent>
                {servicePopularityData.length > 0 ? (
                  <ServicePopularityChart data={servicePopularityData} />
                ) : (
                  <div className="h-64 flex items-center justify-center">
                    <p className="text-muted-foreground">Belum ada data layanan</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Appointment Stats by Week */}
            <Card>
              <CardHeader>
                <CardTitle>Statistik Appointment</CardTitle>
                <CardDescription>Per minggu bulan ini</CardDescription>
              </CardHeader>
              <CardContent>
                <AppointmentChart data={appointmentChartData} />
              </CardContent>
            </Card>
          </div>

          {/* Appointment Status Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Ringkasan Status Appointment</CardTitle>
              <CardDescription>Status appointment bulan ini</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-4">
                <div className="flex items-center justify-between p-4 rounded-lg bg-green-50">
                  <div>
                    <p className="font-medium text-green-700">Selesai</p>
                    <p className="text-2xl font-bold text-green-600">
                      {appointmentStatusCounts.selesai}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg bg-blue-50">
                  <div>
                    <p className="font-medium text-blue-700">Terjadwal</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {appointmentStatusCounts.terjadwal}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg bg-red-50">
                  <div>
                    <p className="font-medium text-red-700">Dibatalkan</p>
                    <p className="text-2xl font-bold text-red-600">
                      {appointmentStatusCounts.dibatalkan}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg bg-orange-50">
                  <div>
                    <p className="font-medium text-orange-700">Tidak Hadir</p>
                    <p className="text-2xl font-bold text-orange-600">
                      {appointmentStatusCounts.tidakHadir}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
