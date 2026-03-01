"use client"

import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, Calendar, User, Phone, MapPin, ArrowRight } from "lucide-react"
import Link from "next/link"

// Appointment Card
interface AppointmentCardProps {
  patientName: string
  serviceName: string
  date: string
  time: string
  status: "dijadwalkan" | "selesai" | "dibatalkan" | "sedang_berlangsung"
  practitionerName?: string
  onClick?: () => void
  className?: string
}

const statusStyles = {
  dijadwalkan: { label: "Dijadwalkan", variant: "outline" as const, className: "border-blue-200 text-blue-700" },
  sedang_berlangsung: { label: "Berlangsung", variant: "default" as const, className: "bg-coral-500" },
  selesai: { label: "Selesai", variant: "default" as const, className: "bg-green-500" },
  dibatalkan: { label: "Dibatalkan", variant: "destructive" as const, className: "" },
}

export function AppointmentCard({
  patientName,
  serviceName,
  date,
  time,
  status,
  practitionerName,
  onClick,
  className,
}: AppointmentCardProps) {
  const statusConfig = statusStyles[status]

  return (
    <div
      className={cn(
        "rounded-xl border bg-white p-4 transition-all hover:shadow-md hover:border-coral-200",
        onClick && "cursor-pointer",
        className
      )}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-coral-100 text-coral-700 font-medium">
            {patientName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
          </div>
          <div>
            <p className="font-medium text-gray-900">{patientName}</p>
            <p className="text-sm text-muted-foreground">{serviceName}</p>
          </div>
        </div>
        <Badge variant={statusConfig.variant} className={statusConfig.className}>
          {statusConfig.label}
        </Badge>
      </div>
      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-1">
          <Calendar className="h-3.5 w-3.5" />
          {date}
        </div>
        <div className="flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" />
          {time}
        </div>
      </div>
      {practitionerName && (
        <div className="mt-2 pt-2 border-t flex items-center gap-1 text-sm text-muted-foreground">
          <User className="h-3.5 w-3.5" />
          {practitionerName}
        </div>
      )}
    </div>
  )
}

// Patient Quick Card
interface PatientCardProps {
  name: string
  phone: string
  lastVisit?: string
  totalVisits?: number
  onClick?: () => void
  className?: string
}

export function PatientCard({
  name,
  phone,
  lastVisit,
  totalVisits,
  onClick,
  className,
}: PatientCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border bg-white p-4 transition-all hover:shadow-md hover:border-coral-200",
        onClick && "cursor-pointer",
        className
      )}
      onClick={onClick}
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-coral-100 text-coral-700 font-semibold">
          {name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
        </div>
        <div>
          <p className="font-semibold text-gray-900">{name}</p>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Phone className="h-3.5 w-3.5" />
            {phone}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between text-sm">
        {lastVisit && (
          <span className="text-muted-foreground">Kunjungan terakhir: {lastVisit}</span>
        )}
        {totalVisits !== undefined && (
          <Badge variant="outline" className="border-coral-200 text-coral-700">
            {totalVisits} kunjungan
          </Badge>
        )}
      </div>
    </div>
  )
}

// Product/Inventory Card
interface ProductCardProps {
  name: string
  category: string
  stock: number
  minStock: number
  price: string
  unit?: string
  onClick?: () => void
  className?: string
}

export function ProductCard({
  name,
  category,
  stock,
  minStock,
  price,
  unit = "pcs",
  onClick,
  className,
}: ProductCardProps) {
  const isLowStock = stock <= minStock
  const stockPercentage = Math.min((stock / (minStock * 3)) * 100, 100)

  return (
    <div
      className={cn(
        "rounded-xl border bg-white p-4 transition-all hover:shadow-md",
        isLowStock ? "border-amber-200 hover:border-amber-300" : "hover:border-coral-200",
        onClick && "cursor-pointer",
        className
      )}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="font-medium text-gray-900">{name}</p>
          <Badge variant="outline" className="mt-1">{category}</Badge>
        </div>
        <p className="font-semibold text-coral-600">{price}</p>
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Stok</span>
          <span className={cn("font-medium", isLowStock ? "text-amber-600" : "text-gray-900")}>
            {stock} {unit}
          </span>
        </div>
        <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
          <div
            className={cn(
              "h-full rounded-full transition-all",
              isLowStock ? "bg-amber-500" : "bg-green-500"
            )}
            style={{ width: `${stockPercentage}%` }}
          />
        </div>
        {isLowStock && (
          <p className="text-xs text-amber-600">Stok di bawah minimum ({minStock} {unit})</p>
        )}
      </div>
    </div>
  )
}

// Transaction Card
interface TransactionCardProps {
  invoiceNumber: string
  patientName: string
  total: string
  date: string
  status: "lunas" | "belum_bayar" | "sebagian"
  onClick?: () => void
  className?: string
}

const paymentStatusStyles = {
  lunas: { label: "Lunas", className: "bg-green-500" },
  belum_bayar: { label: "Belum Bayar", className: "bg-red-500" },
  sebagian: { label: "Sebagian", className: "bg-amber-500" },
}

export function TransactionCard({
  invoiceNumber,
  patientName,
  total,
  date,
  status,
  onClick,
  className,
}: TransactionCardProps) {
  const statusConfig = paymentStatusStyles[status]

  return (
    <div
      className={cn(
        "rounded-xl border bg-white p-4 transition-all hover:shadow-md hover:border-coral-200",
        onClick && "cursor-pointer",
        className
      )}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-2">
        <div>
          <p className="font-mono text-sm text-muted-foreground">{invoiceNumber}</p>
          <p className="font-medium text-gray-900">{patientName}</p>
        </div>
        <Badge className={statusConfig.className}>{statusConfig.label}</Badge>
      </div>
      <div className="flex items-center justify-between pt-2 border-t">
        <span className="text-sm text-muted-foreground">{date}</span>
        <span className="font-semibold text-gray-900">{total}</span>
      </div>
    </div>
  )
}

// Summary Card with Link
interface SummaryCardProps {
  title: string
  children: React.ReactNode
  href?: string
  linkText?: string
  className?: string
}

export function SummaryCard({
  title,
  children,
  href,
  linkText = "Lihat Semua",
  className,
}: SummaryCardProps) {
  return (
    <Card className={cn("border-gray-100", className)}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg text-gray-900">{title}</CardTitle>
        {href && (
          <Button variant="ghost" size="sm" className="text-coral-600 hover:text-coral-700 hover:bg-coral-50" asChild>
            <Link href={href}>
              {linkText}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        )}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  )
}

// Activity Item
interface ActivityItemProps {
  icon: React.ReactNode
  title: string
  description: string
  time: string
  className?: string
}

export function ActivityItem({
  icon,
  title,
  description,
  time,
  className,
}: ActivityItemProps) {
  return (
    <div className={cn("flex items-start gap-3 py-3 border-b last:border-0", className)}>
      <div className="flex-shrink-0 rounded-full bg-coral-100 p-2">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-gray-900 text-sm">{title}</p>
        <p className="text-sm text-muted-foreground truncate">{description}</p>
      </div>
      <span className="text-xs text-muted-foreground whitespace-nowrap">{time}</span>
    </div>
  )
}
