import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://klinify.vercel.app"),
  title: {
    default: "Rafflesia Holistics - Sistem Manajemen Klinik Holistik",
    template: "%s | Rafflesia Holistics",
  },
  description: "Aplikasi manajemen klinik holistik terintegrasi untuk bekam, pijat, terapi herbal, dan layanan kesehatan tradisional",
  keywords: ["klinik", "bekam", "pijat", "herbal", "holistic", "kesehatan", "tradisional"],
  authors: [{ name: "Rafflesia Holistics" }],
  creator: "Rafflesia Holistics",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Rafflesia Holistics - Sistem Manajemen Klinik Holistik",
    description: "Aplikasi manajemen klinik holistik terintegrasi untuk bekam, pijat, terapi herbal, dan layanan kesehatan tradisional",
    url: "/",
    siteName: "Rafflesia Holistics",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "Rafflesia Holistics Logo",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rafflesia Holistics - Sistem Manajemen Klinik Holistik",
    description: "Aplikasi manajemen klinik holistik terintegrasi untuk bekam, pijat, terapi herbal, dan layanan kesehatan tradisional",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body className={inter.className}>
        {children}
        <Toaster />
      </body>
    </html>
  )
}
