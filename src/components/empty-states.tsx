"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  Users,
  Package,
  Calendar,
  Receipt,
  FileText,
  Search,
  Inbox,
  ClipboardList,
  Stethoscope,
} from "lucide-react"

interface EmptyStateProps {
  icon?: React.ReactNode
  title: string
  description: string
  action?: {
    label: string
    href?: string
    onClick?: () => void
  }
  className?: string
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center py-12 px-4", className)}>
      {icon && (
        <div className="mb-4 rounded-full bg-gray-100 p-4">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-semibold text-gray-900 mb-1">{title}</h3>
      <p className="text-sm text-muted-foreground text-center max-w-sm mb-4">
        {description}
      </p>
      {action && (
        action.href ? (
          <Button asChild className="bg-coral-500 hover:bg-coral-600">
            <Link href={action.href}>{action.label}</Link>
          </Button>
        ) : (
          <Button onClick={action.onClick} className="bg-coral-500 hover:bg-coral-600">
            {action.label}
          </Button>
        )
      )}
    </div>
  )
}

export function EmptyPatients() {
  return (
    <EmptyState
      icon={<Users className="h-8 w-8 text-gray-400" />}
      title="Belum ada pasien terdaftar"
      description="Mulai dengan mendaftarkan pasien pertama Anda untuk mengelola data rekam medis."
      action={{
        label: "Tambah Pasien",
        href: "/pasien/tambah",
      }}
    />
  )
}

export function EmptyProducts() {
  return (
    <EmptyState
      icon={<Package className="h-8 w-8 text-gray-400" />}
      title="Inventori kosong"
      description="Tambahkan produk herbal atau obat-obatan ke inventori untuk memulai."
      action={{
        label: "Tambah Produk",
        href: "/inventori/tambah",
      }}
    />
  )
}

export function EmptyAppointments() {
  return (
    <EmptyState
      icon={<Calendar className="h-8 w-8 text-gray-400" />}
      title="Tidak ada jadwal hari ini"
      description="Belum ada appointment yang dijadwalkan untuk hari ini."
      action={{
        label: "Buat Appointment",
        href: "/appointment/tambah",
      }}
    />
  )
}

export function EmptyTransactions() {
  return (
    <EmptyState
      icon={<Receipt className="h-8 w-8 text-gray-400" />}
      title="Belum ada transaksi"
      description="Transaksi akan muncul di sini setelah Anda memproses pembayaran."
      action={{
        label: "Buat Transaksi",
        href: "/kasir",
      }}
    />
  )
}

export function EmptyServices() {
  return (
    <EmptyState
      icon={<Stethoscope className="h-8 w-8 text-gray-400" />}
      title="Belum ada layanan"
      description="Tambahkan layanan klinik seperti bekam, pijat, atau terapi herbal."
      action={{
        label: "Tambah Layanan",
        href: "/layanan/tambah",
      }}
    />
  )
}

export function EmptyMedicalRecords() {
  return (
    <EmptyState
      icon={<FileText className="h-8 w-8 text-gray-400" />}
      title="Belum ada rekam medis"
      description="Rekam medis pasien akan tersimpan di sini setelah kunjungan."
    />
  )
}

export function EmptySearch({ query }: { query: string }) {
  return (
    <EmptyState
      icon={<Search className="h-8 w-8 text-gray-400" />}
      title="Tidak ditemukan"
      description={`Tidak ada hasil untuk "${query}". Coba kata kunci lain.`}
    />
  )
}

export function EmptyInbox() {
  return (
    <EmptyState
      icon={<Inbox className="h-8 w-8 text-gray-400" />}
      title="Kotak masuk kosong"
      description="Tidak ada notifikasi baru saat ini."
    />
  )
}

export function EmptyReports() {
  return (
    <EmptyState
      icon={<ClipboardList className="h-8 w-8 text-gray-400" />}
      title="Belum ada data laporan"
      description="Laporan akan tersedia setelah ada transaksi dan aktivitas klinik."
    />
  )
}
