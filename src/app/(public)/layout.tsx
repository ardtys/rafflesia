"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import {
  Menu,
  X,
  ChevronRight,
  ChevronDown,
  Heart,
  HandHeart,
  Leaf,
  Sparkles,
  MessageCircle,
} from "lucide-react"
import { cn } from "@/lib/utils"

const services = [
  {
    title: "Bekam & Hijamah",
    href: "/layanan/bekam",
    description: "Terapi bekam basah & kering untuk detoksifikasi",
    icon: Heart,
    color: "text-red-500",
  },
  {
    title: "Pijat Tradisional",
    href: "/layanan/pijat",
    description: "Pijat refleksi dan relaksasi tradisional",
    icon: HandHeart,
    color: "text-amber-500",
  },
  {
    title: "Herbal & Thibbun Nabawi",
    href: "/layanan/herbal",
    description: "Pengobatan dengan ramuan herbal alami",
    icon: Leaf,
    color: "text-green-500",
  },
  {
    title: "Ruqyah Syar'iyyah",
    href: "/layanan/ruqyah",
    description: "Terapi spiritual islami sesuai syariat",
    icon: Sparkles,
    color: "text-emerald-500",
  },
]

const navItems = [
  { title: "Beranda", href: "/" },
  { title: "Tentang", href: "/#tentang" },
  { title: "Testimoni", href: "/#testimoni" },
  { title: "Harga", href: "/#harga" },
  { title: "FAQ", href: "/#faq" },
  { title: "Kontak", href: "/#kontak" },
]

function MobileMenu({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [servicesOpen, setServicesOpen] = useState(false)

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-80 bg-white z-50 shadow-2xl lg:hidden overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md overflow-hidden">
                    <Image
                      src="/logo.png"
                      alt="Rafflesia Holistics"
                      width={36}
                      height={36}
                      className="object-contain"
                    />
                  </div>
                  <span className="font-bold text-coral-700">Rafflesia</span>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="space-y-1">
                <Link
                  href="/"
                  className="flex items-center justify-between py-3 px-4 rounded-lg hover:bg-coral-50 text-gray-700 hover:text-coral-600 transition-colors"
                  onClick={onClose}
                >
                  <span className="font-medium">Beranda</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>

                {/* Services Dropdown */}
                <div>
                  <button
                    className="w-full flex items-center justify-between py-3 px-4 rounded-lg hover:bg-coral-50 text-gray-700 hover:text-coral-600 transition-colors"
                    onClick={() => setServicesOpen(!servicesOpen)}
                  >
                    <span className="font-medium">Layanan</span>
                    <ChevronDown className={cn("w-4 h-4 transition-transform", servicesOpen && "rotate-180")} />
                  </button>
                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="pl-4 space-y-1 py-2">
                          {services.map((service) => (
                            <Link
                              key={service.href}
                              href={service.href}
                              className="flex items-center gap-3 py-2 px-4 rounded-lg hover:bg-coral-50 text-gray-600 hover:text-coral-600 transition-colors"
                              onClick={onClose}
                            >
                              <service.icon className={cn("w-4 h-4", service.color)} />
                              <span className="text-sm">{service.title}</span>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {navItems.slice(1).map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center justify-between py-3 px-4 rounded-lg hover:bg-coral-50 text-gray-700 hover:text-coral-600 transition-colors"
                    onClick={onClose}
                  >
                    <span className="font-medium">{item.title}</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                ))}
              </nav>

              <div className="mt-8 space-y-3">
                <Button variant="outline" className="w-full border-coral-200 text-coral-700" asChild>
                  <Link href="/login" onClick={onClose}>Masuk</Link>
                </Button>
                <Button className="w-full bg-gradient-to-r from-coral-500 to-coral-600" asChild>
                  <Link href="/register" onClick={onClose}>Daftar Gratis</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.a
          href="https://wa.me/6281234567890"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 group"
        >
          <MessageCircle className="w-7 h-7 text-white fill-white" />
          <span className="absolute right-full mr-3 px-3 py-2 bg-white rounded-lg shadow-lg text-sm font-medium text-gray-700 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
            Chat WhatsApp
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  )
}

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-lg supports-[backdrop-filter]:bg-background/60"
      >
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center gap-2 group">
              <motion.div
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md overflow-hidden"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <Image
                  src="/logo.png"
                  alt="Rafflesia Holistics"
                  width={36}
                  height={36}
                  className="object-contain"
                />
              </motion.div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-coral-700 leading-tight group-hover:text-coral-600 transition-colors">Rafflesia</span>
                <span className="text-xs text-coral-600 -mt-1">Holistics</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-6">
              <Link
                href="/"
                className={cn(
                  "text-sm font-medium transition-colors hover:text-coral-600",
                  pathname === "/" ? "text-coral-600" : "text-muted-foreground"
                )}
              >
                Beranda
              </Link>

              {/* Services Dropdown */}
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="text-sm font-medium text-muted-foreground hover:text-coral-600 bg-transparent">
                      Layanan
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2">
                        {services.map((service) => (
                          <li key={service.href}>
                            <NavigationMenuLink asChild>
                              <Link
                                href={service.href}
                                className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-coral-50 hover:text-coral-600 focus:bg-coral-50"
                              >
                                <div className="flex items-center gap-2">
                                  <service.icon className={cn("h-5 w-5", service.color)} />
                                  <div className="text-sm font-medium leading-none">{service.title}</div>
                                </div>
                                <p className="line-clamp-2 text-sm leading-snug text-muted-foreground mt-2">
                                  {service.description}
                                </p>
                              </Link>
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>

              {navItems.slice(1).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-muted-foreground hover:text-coral-600 transition-colors"
                >
                  {item.title}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="hidden sm:block">
                <Button variant="ghost" className="text-coral-700 hover:text-coral-800 hover:bg-coral-50" asChild>
                  <Link href="/login">Masuk</Link>
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="hidden sm:block">
                <Button className="bg-gradient-to-r from-coral-500 to-coral-600 hover:from-coral-600 hover:to-coral-700 shadow-lg shadow-coral-500/25" asChild>
                  <Link href="/register">Daftar</Link>
                </Button>
              </motion.div>

              {/* Mobile Menu Button */}
              <button
                className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
                onClick={() => setMobileMenuOpen(true)}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      {/* WhatsApp Button */}
      <WhatsAppButton />

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="py-12 border-t bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <Link href="/" className="flex items-center gap-2 mb-4 group">
                <motion.div
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-md overflow-hidden"
                  whileHover={{ scale: 1.1, rotate: 10 }}
                >
                  <Image
                    src="/logo.png"
                    alt="Rafflesia Holistics"
                    width={40}
                    height={40}
                    className="object-contain"
                  />
                </motion.div>
                <div className="flex flex-col">
                  <span className="text-xl font-bold text-coral-700 leading-tight">Rafflesia</span>
                  <span className="text-sm text-coral-600 -mt-1">Holistics</span>
                </div>
              </Link>
              <p className="text-muted-foreground text-sm mb-4 max-w-sm">
                Pusat pengobatan holistik terpercaya dengan layanan bekam, pijat tradisional,
                terapi herbal, dan ruqyah syar&apos;iyyah.
              </p>
              <p className="text-sm text-coral-600 font-medium italic">
                &quot;Sehat Alami, Berkah Ilahi&quot;
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-gray-900">Layanan</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {services.map((service) => (
                  <li key={service.href}>
                    <Link href={service.href} className="hover:text-coral-600 transition-colors">
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-gray-900">Informasi</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="hover:text-coral-600 transition-colors">
                      {item.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/login" className="hover:text-coral-600 transition-colors">
                    Login Admin
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} Rafflesia Holistics. Hak cipta dilindungi.
            </p>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Dibuat dengan</span>
              <Heart className="h-4 w-4 text-red-500 fill-red-500" />
              <span className="text-sm text-muted-foreground">di Indonesia</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
