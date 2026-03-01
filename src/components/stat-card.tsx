"use client"

import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { LucideIcon } from "lucide-react"

interface StatCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  description?: string
  trend?: {
    value: number
    isPositive: boolean
  }
  variant?: "default" | "coral" | "forest" | "warning" | "info"
  className?: string
}

const variantStyles = {
  default: {
    iconBg: "bg-gray-100",
    iconColor: "text-gray-600",
  },
  coral: {
    iconBg: "bg-coral-100",
    iconColor: "text-coral-600",
  },
  forest: {
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
  },
  warning: {
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
  },
  info: {
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
  },
}

export function StatCard({
  title,
  value,
  icon: Icon,
  description,
  trend,
  variant = "default",
  className,
}: StatCardProps) {
  const styles = variantStyles[variant]

  return (
    <Card className={cn("border-gray-100 hover:shadow-md transition-shadow", className)}>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            {description && (
              <p className="text-xs text-muted-foreground">{description}</p>
            )}
            {trend && (
              <div className="flex items-center gap-1">
                <span
                  className={cn(
                    "text-xs font-medium",
                    trend.isPositive ? "text-green-600" : "text-red-600"
                  )}
                >
                  {trend.isPositive ? "+" : "-"}{Math.abs(trend.value)}%
                </span>
                <span className="text-xs text-muted-foreground">dari bulan lalu</span>
              </div>
            )}
          </div>
          <div className={cn("rounded-full p-3", styles.iconBg)}>
            <Icon className={cn("h-5 w-5", styles.iconColor)} />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Mini stat untuk sidebar atau ringkasan
interface MiniStatProps {
  label: string
  value: string | number
  icon?: LucideIcon
  className?: string
}

export function MiniStat({ label, value, icon: Icon, className }: MiniStatProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {Icon && (
        <div className="rounded-lg bg-coral-100 p-2">
          <Icon className="h-4 w-4 text-coral-600" />
        </div>
      )}
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-semibold text-gray-900">{value}</p>
      </div>
    </div>
  )
}

// Stat group untuk menampilkan beberapa stat dalam satu baris
interface StatGroupProps {
  children: React.ReactNode
  columns?: 2 | 3 | 4
  className?: string
}

export function StatGroup({ children, columns = 4, className }: StatGroupProps) {
  const gridCols = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 lg:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-4",
  }

  return (
    <div className={cn("grid gap-4", gridCols[columns], className)}>
      {children}
    </div>
  )
}

// Progress stat dengan bar
interface ProgressStatProps {
  title: string
  value: number
  max: number
  unit?: string
  variant?: "default" | "coral" | "forest" | "warning"
  className?: string
}

const progressVariants = {
  default: "bg-gray-500",
  coral: "bg-coral-500",
  forest: "bg-green-500",
  warning: "bg-amber-500",
}

export function ProgressStat({
  title,
  value,
  max,
  unit = "",
  variant = "default",
  className,
}: ProgressStatProps) {
  const percentage = Math.min((value / max) * 100, 100)

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">{title}</span>
        <span className="font-medium text-gray-900">
          {value}{unit} / {max}{unit}
        </span>
      </div>
      <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
        <div
          className={cn("h-full rounded-full transition-all", progressVariants[variant])}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}
