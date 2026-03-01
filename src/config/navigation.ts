import { UserRole, NavItem } from '@/types'

export const navigationConfig: Record<UserRole, NavItem[]> = {
  admin: [
    { title: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
    { title: "Klinik", href: "/klinik", icon: "Building2" },
    { title: "Praktisi", href: "/praktisi", icon: "Users" },
    { title: "Pengaturan", href: "/pengaturan", icon: "Settings" },
  ],
  pemilik_klinik: [
    { title: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
    { title: "Pasien", href: "/pasien", icon: "UserRound" },
    { title: "Inventori", href: "/inventori", icon: "Package" },
    { title: "Layanan", href: "/layanan", icon: "Stethoscope" },
    { title: "Praktisi", href: "/praktisi", icon: "Users" },
    { title: "Kasir", href: "/kasir", icon: "Receipt" },
    { title: "Appointment", href: "/appointment", icon: "Calendar" },
    { title: "Laporan", href: "/laporan", icon: "BarChart3" },
    { title: "Pengaturan", href: "/pengaturan", icon: "Settings" },
  ],
  praktisi: [
    { title: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
    { title: "Pasien", href: "/pasien", icon: "UserRound" },
    { title: "Inventori", href: "/inventori", icon: "Package" },
    { title: "Kasir", href: "/kasir", icon: "Receipt" },
    { title: "Appointment", href: "/appointment", icon: "Calendar" },
    { title: "Pengaturan", href: "/pengaturan", icon: "Settings" },
  ],
}

export function getNavigation(role: UserRole): NavItem[] {
  return navigationConfig[role] || []
}
