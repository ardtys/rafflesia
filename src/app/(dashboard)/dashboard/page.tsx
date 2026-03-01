"use client"

import { useMemo } from "react"
import Link from "next/link"
import Image from "next/image"
import { useAuthStore } from "@/stores/auth-store"
import { usePatients } from "@/hooks/use-patients"
import { useAppointments } from "@/hooks/use-appointments"
import { useTransactions } from "@/hooks/use-transactions"
import { useInventory } from "@/hooks/use-inventory"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { formatCurrency, formatDate, isToday } from "@/lib/utils"
import { LABELS } from "@/lib/constants"
import {
  Users,
  Calendar,
  DollarSign,
  AlertTriangle,
  Plus,
  ArrowRight,
  Clock,
  Package,
} from "lucide-react"

export default function DashboardPage() {
  const { user } = useAuthStore()
  const { patients } = usePatients()
  const { appointments } = useAppointments()
  const { transactions } = useTransactions()
  const { products, lowStockProducts } = useInventory()

  // Calculate stats
  const todayAppointments = useMemo(() =>
    appointments.filter(a => isToday(a.date)),
    [appointments]
  )

  const monthlyRevenue = useMemo(() =>
    transactions
      .filter(t => t.paymentStatus === 'lunas')
      .reduce((sum, t) => sum + t.total, 0),
    [transactions]
  )

  const pendingTransactions = useMemo(() =>
    transactions.filter(t => t.paymentStatus === 'belum_bayar'),
    [transactions]
  )

  const stats = [
    {
      title: "Total Pasien",
      value: patients.length,
      icon: Users,
      color: "text-coral-600",
      bgColor: "bg-coral-100",
    },
    {
      title: "Appointment Hari Ini",
      value: todayAppointments.length,
      icon: Calendar,
      color: "text-coral-600",
      bgColor: "bg-coral-100",
    },
    {
      title: "Pendapatan Bulan Ini",
      value: formatCurrency(monthlyRevenue),
      icon: DollarSign,
      color: "text-forest-600",
      bgColor: "bg-forest-100",
    },
    {
      title: "Stok Menipis",
      value: lowStockProducts.length,
      icon: AlertTriangle,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
      alert: lowStockProducts.length > 0,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Assalamu&apos;alaikum, {user?.name?.split(' ')[0]}!
          </h1>
          <p className="text-muted-foreground">
            {user?.role && LABELS.ROLES[user.role]} - Rafflesia Holistics
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-coral-600">
          <Image src="/logo.png" alt="Logo" width={24} height={24} />
          <span className="text-sm font-medium italic">&quot;Sehat Alami, Berkah Ilahi&quot;</span>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-2">
        <Button className="bg-gradient-to-r from-coral-500 to-coral-600 hover:from-coral-600 hover:to-coral-700" asChild>
          <Link href="/pasien/tambah">
            <Plus className="mr-2 h-4 w-4" />
            Pasien Baru
          </Link>
        </Button>
        <Button variant="outline" className="border-coral-200 text-coral-700 hover:bg-coral-50" asChild>
          <Link href="/kasir">
            <DollarSign className="mr-2 h-4 w-4" />
            Buat Transaksi
          </Link>
        </Button>
        <Button variant="outline" className="border-coral-200 text-coral-700 hover:bg-coral-50" asChild>
          <Link href="/appointment/tambah">
            <Calendar className="mr-2 h-4 w-4" />
            Buat Appointment
          </Link>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-gray-100 hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`rounded-full p-3 ${stat.bgColor}`}>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
              </div>
              {stat.alert && (
                <p className="mt-2 text-xs text-orange-600">Perlu restock segera!</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Today's Appointments */}
        <Card className="border-gray-100">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg text-gray-900">Appointment Hari Ini</CardTitle>
              <CardDescription>Jadwal pasien yang akan datang</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-coral-600 hover:text-coral-700 hover:bg-coral-50" asChild>
              <Link href="/appointment">
                Lihat Semua
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {todayAppointments.length > 0 ? (
              <div className="space-y-4">
                {todayAppointments.slice(0, 4).map((apt) => (
                  <div key={apt.id} className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-coral-100">
                        <Clock className="h-5 w-5 text-coral-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{apt.patientName}</p>
                        <p className="text-sm text-muted-foreground">{apt.serviceName}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-coral-600">{apt.startTime}</p>
                      <Badge variant="outline" className="mt-1 border-coral-200 text-coral-700">
                        {LABELS.APPOINTMENT_STATUS[apt.status]}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-4">
                Tidak ada appointment hari ini
              </p>
            )}
          </CardContent>
        </Card>

        {/* Pending Payments */}
        <Card className="border-gray-100">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg text-gray-900">Pembayaran Tertunda</CardTitle>
              <CardDescription>Transaksi yang belum lunas</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-coral-600 hover:text-coral-700 hover:bg-coral-50" asChild>
              <Link href="/kasir/transaksi">
                Lihat Semua
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {pendingTransactions.length > 0 ? (
              <div className="space-y-4">
                {pendingTransactions.slice(0, 4).map((trx) => (
                  <div key={trx.id} className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0">
                    <div>
                      <p className="font-medium text-gray-900">{trx.patientName}</p>
                      <p className="text-sm text-muted-foreground">{trx.invoiceNumber}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900">{formatCurrency(trx.total)}</p>
                      <Badge variant="destructive" className="mt-1">Belum Bayar</Badge>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-4">
                Semua pembayaran sudah lunas
              </p>
            )}
          </CardContent>
        </Card>

        {/* Low Stock Alert */}
        <Card className="border-gray-100">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg text-gray-900">Stok Menipis</CardTitle>
              <CardDescription>Produk yang perlu di-restock</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-coral-600 hover:text-coral-700 hover:bg-coral-50" asChild>
              <Link href="/inventori">
                Lihat Semua
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {lowStockProducts.length > 0 ? (
              <div className="space-y-4">
                {lowStockProducts.slice(0, 4).map((product) => (
                  <div key={product.id} className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100">
                        <Package className="h-5 w-5 text-orange-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{product.name}</p>
                        <p className="text-sm text-muted-foreground">Min. stok: {product.minStock}</p>
                      </div>
                    </div>
                    <Badge variant="warning" className="bg-orange-100 text-orange-700 hover:bg-orange-100">
                      Sisa {product.stock}
                    </Badge>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-4">
                Semua stok dalam kondisi aman
              </p>
            )}
          </CardContent>
        </Card>

        {/* Recent Transactions */}
        <Card className="border-gray-100">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg text-gray-900">Transaksi Terbaru</CardTitle>
              <CardDescription>Riwayat transaksi terakhir</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-coral-600 hover:text-coral-700 hover:bg-coral-50" asChild>
              <Link href="/kasir/transaksi">
                Lihat Semua
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {transactions.length > 0 ? (
              <div className="space-y-4">
                {transactions.slice(0, 3).map((trx) => (
                  <div key={trx.id} className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0">
                    <div>
                      <p className="font-medium text-gray-900">{trx.patientName}</p>
                      <p className="text-sm text-muted-foreground">
                        {formatDate(trx.createdAt)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900">{formatCurrency(trx.total)}</p>
                      <Badge
                        variant={trx.paymentStatus === 'lunas' ? 'default' : 'destructive'}
                        className={trx.paymentStatus === 'lunas' ? 'bg-coral-500 hover:bg-coral-600' : ''}
                      >
                        {LABELS.PAYMENT_STATUS[trx.paymentStatus]}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-4">
                Belum ada transaksi
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
