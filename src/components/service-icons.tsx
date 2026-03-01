"use client"

import { cn } from "@/lib/utils"

interface ServiceIconProps {
  className?: string
  size?: "sm" | "md" | "lg"
}

const sizeMap = {
  sm: "w-8 h-8",
  md: "w-12 h-12",
  lg: "w-16 h-16",
}

// Icon untuk Bekam/Hijamah
export function BekamIcon({ className, size = "md" }: ServiceIconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(sizeMap[size], className)}
    >
      <circle cx="24" cy="24" r="22" fill="#FEE2E2" />
      <path
        d="M16 18C16 14 32 14 32 18L30 32C30 34 18 34 18 32L16 18Z"
        fill="#E25A30"
        stroke="#DC2626"
        strokeWidth="1.5"
      />
      <ellipse cx="24" cy="18" rx="8" ry="3" fill="#F87171" />
      <path d="M22 12V8" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" />
      <path d="M24 10V6" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" />
      <path d="M26 12V8" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

// Icon untuk Pijat Tradisional
export function PijatIcon({ className, size = "md" }: ServiceIconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(sizeMap[size], className)}
    >
      <circle cx="24" cy="24" r="22" fill="#FEF3C7" />
      <path
        d="M14 22C14 20 16 18 18 18H22C24 18 26 20 26 22V30C26 32 24 34 22 34H18C16 34 14 32 14 30V22Z"
        fill="#F8A088"
        stroke="#E25A30"
        strokeWidth="1.5"
      />
      <path d="M16 18L15 14" stroke="#F8A088" strokeWidth="3" strokeLinecap="round" />
      <path d="M19 17L18 12" stroke="#F8A088" strokeWidth="3" strokeLinecap="round" />
      <path d="M22 17L23 12" stroke="#F8A088" strokeWidth="3" strokeLinecap="round" />
      <circle cx="32" cy="26" r="8" stroke="#22C55E" strokeWidth="1.5" fill="none" opacity="0.6" />
      <circle cx="32" cy="26" r="5" stroke="#22C55E" strokeWidth="1" fill="none" opacity="0.4" />
    </svg>
  )
}

// Icon untuk Herbal/Thibbun Nabawi
export function HerbalIcon({ className, size = "md" }: ServiceIconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(sizeMap[size], className)}
    >
      <circle cx="24" cy="24" r="22" fill="#DCFCE7" />
      <path
        d="M16 24L18 36C18 38 30 38 30 36L32 24C32 22 24 20 24 20C24 20 16 22 16 24Z"
        fill="#8B5A2B"
        stroke="#6B4423"
        strokeWidth="1.5"
      />
      <ellipse cx="24" cy="24" rx="8" ry="3" fill="#22C55E" />
      <circle cx="21" cy="23" r="2" fill="#16A34A" />
      <circle cx="27" cy="24" r="1.5" fill="#16A34A" />
      <path
        d="M24 20V14"
        stroke="#6B4423"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="24" cy="11" r="3" fill="#8B5A2B" />
      <path d="M12 30Q16 22 14 30Q13 28 12 30" fill="#22C55E" />
      <path d="M34 28Q38 20 36 28Q35 26 34 28" fill="#22C55E" />
    </svg>
  )
}

// Icon untuk Ruqyah Syar'iyyah
export function RuqyahIcon({ className, size = "md" }: ServiceIconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(sizeMap[size], className)}
    >
      <circle cx="24" cy="24" r="22" fill="#F0FDF4" />
      <rect x="12" y="16" width="24" height="18" rx="2" fill="#22C55E" />
      <rect x="14" y="18" width="20" height="14" rx="1" fill="#F0FDF4" />
      <rect x="23" y="16" width="2" height="18" fill="#16A34A" />
      <path d="M17 22Q20 20 22 22" stroke="#22C55E" strokeWidth="1" fill="none" />
      <path d="M17 26Q20 24 22 26" stroke="#22C55E" strokeWidth="1" fill="none" />
      <path d="M17 30Q20 28 22 30" stroke="#22C55E" strokeWidth="1" fill="none" />
      <path d="M26 22Q29 20 32 22" stroke="#22C55E" strokeWidth="1" fill="none" />
      <path d="M26 26Q29 24 32 26" stroke="#22C55E" strokeWidth="1" fill="none" />
      <path d="M26 30Q29 28 32 30" stroke="#22C55E" strokeWidth="1" fill="none" />
      <path d="M24 10L24 6" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
      <path d="M30 12L34 8" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M18 12L14 8" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

// Icon untuk Konsultasi
export function KonsultasiIcon({ className, size = "md" }: ServiceIconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(sizeMap[size], className)}
    >
      <circle cx="24" cy="24" r="22" fill="#EDE9FE" />
      <circle cx="18" cy="20" r="6" fill="#F8A088" />
      <rect x="12" y="26" width="12" height="14" rx="4" fill="#E25A30" />
      <circle cx="32" cy="20" r="6" fill="#F8A088" />
      <rect x="26" y="26" width="12" height="14" rx="4" fill="#22C55E" />
      <path d="M22 14Q24 10 28 14" stroke="#8B5CF6" strokeWidth="2" fill="none" />
    </svg>
  )
}

// Icon untuk Akupunktur
export function AkupunkturIcon({ className, size = "md" }: ServiceIconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(sizeMap[size], className)}
    >
      <circle cx="24" cy="24" r="22" fill="#CFFAFE" />
      <ellipse cx="24" cy="28" rx="12" ry="8" fill="#F8A088" stroke="#E25A30" strokeWidth="1.5" />
      <line x1="18" y1="24" x2="18" y2="16" stroke="#0EA5E9" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="22" y1="22" x2="22" y2="12" stroke="#0EA5E9" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="26" y1="22" x2="26" y2="12" stroke="#0EA5E9" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="30" y1="24" x2="30" y2="16" stroke="#0EA5E9" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="18" cy="15" r="1.5" fill="#0EA5E9" />
      <circle cx="22" cy="11" r="1.5" fill="#0EA5E9" />
      <circle cx="26" cy="11" r="1.5" fill="#0EA5E9" />
      <circle cx="30" cy="15" r="1.5" fill="#0EA5E9" />
    </svg>
  )
}

// Badge untuk tipe layanan
interface ServiceBadgeProps {
  type: "bekam" | "pijat" | "herbal" | "ruqyah" | "konsultasi" | "akupunktur"
  showLabel?: boolean
  size?: "sm" | "md"
}

const serviceConfig = {
  bekam: { Icon: BekamIcon, label: "Bekam", color: "bg-red-100 text-red-700" },
  pijat: { Icon: PijatIcon, label: "Pijat", color: "bg-amber-100 text-amber-700" },
  herbal: { Icon: HerbalIcon, label: "Herbal", color: "bg-green-100 text-green-700" },
  ruqyah: { Icon: RuqyahIcon, label: "Ruqyah", color: "bg-emerald-100 text-emerald-700" },
  konsultasi: { Icon: KonsultasiIcon, label: "Konsultasi", color: "bg-purple-100 text-purple-700" },
  akupunktur: { Icon: AkupunkturIcon, label: "Akupunktur", color: "bg-cyan-100 text-cyan-700" },
}

export function ServiceBadge({ type, showLabel = true, size = "md" }: ServiceBadgeProps) {
  const config = serviceConfig[type]
  if (!config) return null

  const { Icon, label, color } = config

  return (
    <div className={cn("inline-flex items-center gap-2 rounded-full px-3 py-1.5", color)}>
      <Icon size={size === "sm" ? "sm" : "md"} className="w-5 h-5" />
      {showLabel && <span className="text-sm font-medium">{label}</span>}
    </div>
  )
}

// Service Card Component
interface ServiceCardProps {
  type: "bekam" | "pijat" | "herbal" | "ruqyah" | "konsultasi" | "akupunktur"
  name: string
  description?: string
  price?: string
  duration?: string
  className?: string
  onClick?: () => void
}

export function ServiceCard({
  type,
  name,
  description,
  price,
  duration,
  className,
  onClick,
}: ServiceCardProps) {
  const config = serviceConfig[type]
  if (!config) return null

  const { Icon } = config

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-xl border bg-white p-6 transition-all hover:shadow-lg hover:border-coral-200",
        onClick && "cursor-pointer",
        className
      )}
      onClick={onClick}
    >
      <div className="mb-4">
        <Icon size="lg" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 group-hover:text-coral-600 transition-colors">
        {name}
      </h3>
      {description && (
        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{description}</p>
      )}
      <div className="mt-4 flex items-center justify-between">
        {price && <span className="text-lg font-bold text-coral-600">{price}</span>}
        {duration && <span className="text-sm text-muted-foreground">{duration}</span>}
      </div>
    </div>
  )
}
