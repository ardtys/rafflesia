"use client"

import { cn } from "@/lib/utils"

// Pattern latar belakang yang subtle
export function DotPattern({ className }: { className?: string }) {
  return (
    <svg
      className={cn("absolute inset-0 h-full w-full", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id="dot-pattern"
          x="0"
          y="0"
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1" fill="currentColor" opacity="0.15" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#dot-pattern)" />
    </svg>
  )
}

// Gradient blur untuk background
interface GradientBlobProps {
  className?: string
  variant?: "coral" | "green" | "mixed"
}

export function GradientBlob({ className, variant = "coral" }: GradientBlobProps) {
  const colors = {
    coral: "from-coral-200/40 to-orange-200/40",
    green: "from-green-200/40 to-emerald-200/40",
    mixed: "from-coral-200/40 via-orange-200/30 to-green-200/40",
  }

  return (
    <div
      className={cn(
        "absolute rounded-full blur-3xl bg-gradient-to-br",
        colors[variant],
        className
      )}
    />
  )
}

// Page header dengan dekorasi
interface PageHeaderProps {
  title: string
  description?: string
  subtitle?: string // alias for description
  children?: React.ReactNode
  className?: string
}

export function PageHeader({ title, description, subtitle, children, className }: PageHeaderProps) {
  const text = description || subtitle
  return (
    <div className={cn("flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between", className)}>
      <div>
        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
        {text && (
          <p className="text-muted-foreground">{text}</p>
        )}
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  )
}

// Divider dengan teks
interface DividerProps {
  text?: string
  className?: string
}

export function Divider({ text, className }: DividerProps) {
  if (!text) {
    return <hr className={cn("border-gray-200", className)} />
  }

  return (
    <div className={cn("flex items-center gap-4", className)}>
      <div className="flex-1 border-t border-gray-200" />
      <span className="text-sm text-muted-foreground">{text}</span>
      <div className="flex-1 border-t border-gray-200" />
    </div>
  )
}

// Card dengan highlight di atas
interface HighlightCardProps {
  children: React.ReactNode
  variant?: "coral" | "green" | "blue" | "amber"
  className?: string
}

const highlightColors = {
  coral: "from-coral-500 to-coral-600",
  green: "from-green-500 to-green-600",
  blue: "from-blue-500 to-blue-600",
  amber: "from-amber-500 to-amber-600",
}

export function HighlightCard({ children, variant = "coral", className }: HighlightCardProps) {
  return (
    <div className={cn("relative rounded-xl border bg-white overflow-hidden", className)}>
      <div className={cn("absolute top-0 left-0 right-0 h-1 bg-gradient-to-r", highlightColors[variant])} />
      {children}
    </div>
  )
}

// Section wrapper dengan background pattern
interface SectionProps {
  children: React.ReactNode
  variant?: "white" | "muted" | "gradient"
  className?: string
}

export function Section({ children, variant = "white", className }: SectionProps) {
  const bgStyles = {
    white: "bg-white",
    muted: "bg-gray-50",
    gradient: "bg-gradient-to-br from-coral-50 via-orange-50/50 to-white",
  }

  return (
    <section className={cn("relative", bgStyles[variant], className)}>
      {children}
    </section>
  )
}

// Avatar group untuk menampilkan beberapa avatar
interface AvatarGroupProps {
  avatars: { name: string; color?: string }[]
  max?: number
  size?: "sm" | "md"
  className?: string
}

export function AvatarGroup({ avatars, max = 3, size = "md", className }: AvatarGroupProps) {
  const displayed = avatars.slice(0, max)
  const remaining = avatars.length - max

  const sizeClasses = {
    sm: "h-6 w-6 text-xs",
    md: "h-8 w-8 text-sm",
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <div className={cn("flex -space-x-2", className)}>
      {displayed.map((avatar, idx) => (
        <div
          key={idx}
          className={cn(
            "inline-flex items-center justify-center rounded-full border-2 border-white font-medium",
            avatar.color || "bg-coral-500 text-white",
            sizeClasses[size]
          )}
          title={avatar.name}
        >
          {getInitials(avatar.name)}
        </div>
      ))}
      {remaining > 0 && (
        <div
          className={cn(
            "inline-flex items-center justify-center rounded-full border-2 border-white bg-gray-200 text-gray-600",
            sizeClasses[size]
          )}
        >
          +{remaining}
        </div>
      )}
    </div>
  )
}

// Status indicator
interface StatusIndicatorProps {
  status: "online" | "offline" | "busy" | "away"
  showLabel?: boolean
  className?: string
}

const statusConfig = {
  online: { color: "bg-green-500", label: "Online" },
  offline: { color: "bg-gray-400", label: "Offline" },
  busy: { color: "bg-red-500", label: "Sibuk" },
  away: { color: "bg-amber-500", label: "Away" },
}

export function StatusIndicator({ status, showLabel = false, className }: StatusIndicatorProps) {
  const config = statusConfig[status]

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <span className={cn("h-2 w-2 rounded-full", config.color)} />
      {showLabel && <span className="text-sm text-muted-foreground">{config.label}</span>}
    </div>
  )
}

// Loading skeleton dengan shimmer effect
interface SkeletonCardProps {
  className?: string
}

export function SkeletonCard({ className }: SkeletonCardProps) {
  return (
    <div className={cn("rounded-xl border bg-white p-6 space-y-4", className)}>
      <div className="flex items-center gap-4">
        <div className="h-12 w-12 rounded-full bg-gray-200 animate-pulse" />
        <div className="space-y-2 flex-1">
          <div className="h-4 w-1/3 bg-gray-200 rounded animate-pulse" />
          <div className="h-3 w-1/2 bg-gray-200 rounded animate-pulse" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-3 w-full bg-gray-200 rounded animate-pulse" />
        <div className="h-3 w-4/5 bg-gray-200 rounded animate-pulse" />
      </div>
    </div>
  )
}

// Info box untuk tips atau informasi
interface InfoBoxProps {
  title?: string
  children: React.ReactNode
  variant?: "info" | "warning" | "success" | "tip"
  className?: string
}

const infoBoxStyles = {
  info: "bg-blue-50 border-blue-200 text-blue-800",
  warning: "bg-amber-50 border-amber-200 text-amber-800",
  success: "bg-green-50 border-green-200 text-green-800",
  tip: "bg-coral-50 border-coral-200 text-coral-800",
}

export function InfoBox({ title, children, variant = "info", className }: InfoBoxProps) {
  return (
    <div className={cn("rounded-lg border p-4", infoBoxStyles[variant], className)}>
      {title && <p className="font-medium mb-1">{title}</p>}
      <div className="text-sm">{children}</div>
    </div>
  )
}
