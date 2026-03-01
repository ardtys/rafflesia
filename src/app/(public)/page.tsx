"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, useInView, useScroll, useSpring, useTransform, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Heart,
  Users,
  Package,
  Calendar,
  Receipt,
  BarChart3,
  Shield,
  CheckCircle,
  ArrowRight,
  Star,
  Leaf,
  Clock,
  MapPin,
  Phone,
  Mail,
  Sparkles,
  HandHeart,
  ChevronDown,
  Play,
  MessageCircle,
  Minus,
  Plus,
  Award,
  Zap,
  Target,
  TrendingUp,
} from "lucide-react"
import {
  HeroIllustration,
} from "@/components/illustrations"

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0 }
}

const fadeInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0 }
}

const fadeInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0 }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 }
}

// Animated Counter Component
function AnimatedCounter({ target, duration = 2, suffix = "" }: { target: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  useEffect(() => {
    if (isInView) {
      let start = 0
      const end = target
      const incrementTime = (duration * 1000) / end
      const timer = setInterval(() => {
        start += 1
        setCount(start)
        if (start >= end) clearInterval(timer)
      }, incrementTime)
      return () => clearInterval(timer)
    }
  }, [isInView, target, duration])

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>
}

// Floating Animation Component
function FloatingElement({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      animate={{
        y: [0, -10, 0],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut",
        delay
      }}
    >
      {children}
    </motion.div>
  )
}

// Section Wrapper with scroll animation
function AnimatedSection({ children, className = "", delay = 0, id }: { children: React.ReactNode; className?: string; delay?: number; id?: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <motion.section
      ref={ref}
      id={id}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={fadeInUp}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.section>
  )
}

// FAQ Accordion Item
function FAQItem({ question, answer, isOpen, onClick }: { question: string; answer: string; isOpen: boolean; onClick: () => void }) {
  return (
    <motion.div
      className="border-b border-gray-200 last:border-0"
      initial={false}
    >
      <button
        className="w-full py-5 flex items-center justify-between text-left group"
        onClick={onClick}
      >
        <span className="font-medium text-gray-900 group-hover:text-coral-600 transition-colors pr-4">{question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0"
        >
          {isOpen ? (
            <Minus className="w-5 h-5 text-coral-500" />
          ) : (
            <Plus className="w-5 h-5 text-gray-400 group-hover:text-coral-500" />
          )}
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-muted-foreground leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function LandingPage() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })

  // Parallax effects
  const heroRef = useRef(null)
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  })
  const heroY = useTransform(heroProgress, [0, 1], ["0%", "30%"])
  const heroOpacity = useTransform(heroProgress, [0, 0.8], [1, 0])

  const features = [
    {
      icon: Users,
      title: "Manajemen Pasien",
      description: "Kelola data pasien lengkap dengan rekam medis digital yang aman dan mudah diakses.",
      color: "bg-coral-500",
    },
    {
      icon: Package,
      title: "Inventori Herbal & Obat",
      description: "Pantau stok produk herbal dan obat dengan alert otomatis saat stok menipis.",
      color: "bg-coral-600",
    },
    {
      icon: Receipt,
      title: "Kasir / POS",
      description: "Proses transaksi dengan cepat, generate invoice otomatis, dan lacak pembayaran.",
      color: "bg-forest-500",
    },
    {
      icon: Calendar,
      title: "Appointment",
      description: "Kelola jadwal terapis dan booking pasien dengan sistem kalender terintegrasi.",
      color: "bg-forest-600",
    },
    {
      icon: BarChart3,
      title: "Laporan & Analitik",
      description: "Dashboard analitik lengkap untuk memantau performa klinik Anda.",
      color: "bg-coral-700",
    },
    {
      icon: Shield,
      title: "Keamanan Data",
      description: "Data pasien terenkripsi dan aman dengan standar keamanan tinggi.",
      color: "bg-forest-700",
    },
  ]

  const services = [
    {
      name: "Bekam & Hijamah",
      desc: "Terapi bekam basah & kering untuk mengeluarkan darah kotor dan melancarkan peredaran darah. Dilakukan oleh terapis bersertifikat dengan peralatan steril.",
      icon: Heart,
      color: "from-coral-500 to-red-500",
      benefits: ["Melancarkan peredaran darah", "Mengurangi racun tubuh", "Meredakan nyeri"],
      href: "/layanan/bekam"
    },
    {
      name: "Pijat Tradisional",
      desc: "Pijat refleksi dan relaksasi untuk menghilangkan pegal-pegal, stress, dan memulihkan energi tubuh. Teknik pijat tradisional Jawa yang sudah teruji.",
      icon: HandHeart,
      color: "from-amber-500 to-orange-500",
      benefits: ["Menghilangkan pegal", "Relaksasi otot", "Meningkatkan kualitas tidur"],
      href: "/layanan/pijat"
    },
    {
      name: "Herbal & Thibbun Nabawi",
      desc: "Pengobatan menggunakan ramuan herbal alami dan metode Thibbun Nabawi. Madu, habbatussauda, minyak zaitun, dan berbagai herbal berkhasiat lainnya.",
      icon: Leaf,
      color: "from-forest-500 to-green-600",
      benefits: ["100% bahan alami", "Tanpa efek samping", "Sesuai sunnah Nabi"],
      href: "/layanan/herbal"
    },
    {
      name: "Ruqyah Syar'iyyah",
      desc: "Terapi spiritual islami dengan membacakan ayat-ayat Al-Quran. Dilakukan oleh ustadz yang kompeten sesuai dengan tuntunan syariat Islam.",
      icon: Sparkles,
      color: "from-emerald-500 to-teal-600",
      benefits: ["Sesuai syariat Islam", "Ustadz berpengalaman", "Pendampingan pasca terapi"],
      href: "/layanan/ruqyah"
    },
  ]

  const processSteps = [
    {
      step: 1,
      title: "Konsultasi Awal",
      desc: "Ceritakan keluhan Anda kepada terapis kami. Konsultasi pertama GRATIS.",
      icon: MessageCircle
    },
    {
      step: 2,
      title: "Diagnosa & Rekomendasi",
      desc: "Terapis akan menganalisa kondisi dan merekomendasikan terapi yang sesuai.",
      icon: Target
    },
    {
      step: 3,
      title: "Proses Terapi",
      desc: "Jalani terapi dengan nyaman di ruangan yang bersih dan terapis profesional.",
      icon: Zap
    },
    {
      step: 4,
      title: "Sehat & Bahagia",
      desc: "Rasakan perubahan positif pada kesehatan Anda. Follow-up berkala tersedia.",
      icon: TrendingUp
    },
  ]

  const stats = [
    { value: 1500, label: "Pasien Terlayani", suffix: "+" },
    { value: 50, label: "Jenis Layanan", suffix: "+" },
    { value: 15, label: "Terapis Profesional", suffix: "+" },
    { value: 8, label: "Tahun Pengalaman", suffix: "+" },
  ]

  const testimonials = [
    {
      name: "Bapak Ahmad Hidayat",
      role: "Pasien Bekam Rutin",
      content: "Alhamdulillah setelah rutin bekam di Rafflesia Holistics, badan terasa lebih segar dan sehat. Pelayanannya sangat profesional dan terapisnya ramah.",
      avatar: "AH",
      rating: 5,
    },
    {
      name: "Ibu Siti Rahmawati",
      role: "Pasien Terapi Herbal",
      content: "Ramuan herbalnya sangat berkhasiat. Keluhan saya berangsur membaik setelah mengikuti program terapi di sini. Recommended!",
      avatar: "SR",
      rating: 5,
    },
    {
      name: "Ustadz Mahmud",
      role: "Pasien Ruqyah",
      content: "Tempat yang amanah untuk berobat. Terapisnya kompeten dan sesuai dengan syariat Islam. Sangat direkomendasikan untuk umat.",
      avatar: "UM",
      rating: 5,
    },
  ]

  const packages = [
    {
      name: "Paket Starter",
      price: "150.000",
      period: "per sesi",
      description: "Cocok untuk konsultasi dan terapi ringan",
      features: [
        "Konsultasi awal gratis",
        "1x sesi bekam kering / pijat refleksi",
        "Durasi 45-60 menit",
        "Ramuan herbal ringan"
      ],
      popular: false,
      color: "border-gray-200"
    },
    {
      name: "Paket Reguler",
      price: "350.000",
      period: "per sesi",
      description: "Pilihan terpopuler untuk terapi menyeluruh",
      features: [
        "Semua fitur Paket Starter",
        "1x sesi bekam basah lengkap",
        "Durasi 90-120 menit",
        "Ramuan herbal premium",
        "Follow-up via WhatsApp"
      ],
      popular: true,
      color: "border-coral-500"
    },
    {
      name: "Paket Premium",
      price: "750.000",
      period: "per paket",
      description: "Program intensif 4x sesi dalam sebulan",
      features: [
        "Semua fitur Paket Reguler",
        "4x sesi terapi (hemat 200rb)",
        "Konsultasi online unlimited",
        "Minyak zaitun & madu eksklusif",
        "Prioritas jadwal",
        "Home visit (area tertentu)"
      ],
      popular: false,
      color: "border-forest-500"
    },
  ]

  const faqs = [
    {
      question: "Apa itu bekam dan apa manfaatnya?",
      answer: "Bekam (hijamah) adalah metode pengobatan tradisional dengan cara mengeluarkan darah kotor dari tubuh. Manfaatnya antara lain melancarkan peredaran darah, mengeluarkan racun, meredakan nyeri otot dan sendi, serta meningkatkan sistem kekebalan tubuh. Bekam telah dianjurkan dalam hadits Nabi SAW."
    },
    {
      question: "Apakah bekam aman dan tidak sakit?",
      answer: "Ya, bekam yang dilakukan oleh terapis profesional sangat aman. Kami menggunakan peralatan steril sekali pakai. Rasa yang dirasakan hanya seperti dicubit ringan. Setelah terapi, tubuh akan terasa lebih ringan dan segar."
    },
    {
      question: "Berapa lama durasi satu sesi terapi?",
      answer: "Durasi terapi bervariasi tergantung jenis layanan. Pijat refleksi sekitar 45-60 menit, bekam kering 30-45 menit, bekam basah 60-90 menit. Konsultasi awal biasanya memakan waktu 15-30 menit tambahan."
    },
    {
      question: "Apakah bisa konsultasi dulu sebelum terapi?",
      answer: "Tentu bisa! Kami menyediakan konsultasi awal GRATIS untuk pasien baru. Anda bisa menceritakan keluhan dan kami akan merekomendasikan terapi yang paling sesuai dengan kondisi Anda."
    },
    {
      question: "Apakah tersedia layanan home visit?",
      answer: "Ya, kami menyediakan layanan home visit untuk area Jakarta, Bogor, Depok, Tangerang, dan Bekasi (JABODETABEK). Biaya tambahan akan disesuaikan dengan jarak lokasi. Hubungi kami untuk informasi lebih lanjut."
    },
    {
      question: "Bagaimana cara membuat janji/appointment?",
      answer: "Anda bisa membuat janji melalui WhatsApp di nomor 0812-3456-7890, atau langsung daftar melalui website kami. Pilih layanan, tanggal, dan jam yang tersedia. Kami akan mengkonfirmasi jadwal Anda."
    },
  ]

  const whyChooseUs = [
    { title: "Terapis Bersertifikat", desc: "Semua terapis kami tersertifikasi dan berpengalaman", icon: Award },
    { title: "Metode Sesuai Syariat", desc: "Pengobatan berdasarkan Thibbun Nabawi", icon: Shield },
    { title: "Produk Herbal Berkualitas", desc: "Bahan herbal pilihan dan berkualitas", icon: Leaf },
    { title: "Tempat Nyaman & Bersih", desc: "Fasilitas modern dengan standar tinggi", icon: Sparkles },
    { title: "Harga Terjangkau", desc: "Biaya layanan yang ramah di kantong", icon: Receipt },
    { title: "Konsultasi Gratis", desc: "Konsultasi awal gratis untuk pasien baru", icon: MessageCircle },
  ]

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-16 left-0 right-0 h-1 bg-gradient-to-r from-coral-500 to-coral-600 origin-left z-[100]"
        style={{ scaleX }}
      />

      {/* Hero Section with Parallax */}
      <section ref={heroRef} className="relative overflow-hidden py-16 lg:py-24">
        {/* Animated Background */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-coral-50 via-orange-50/50 to-red-50"
          style={{ y: heroY }}
        />

        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-coral-200/40 rounded-full blur-3xl"
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-orange-200/40 rounded-full blur-3xl"
          animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div className="container mx-auto px-4 relative" style={{ opacity: heroOpacity }}>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Badge className="mb-6 bg-coral-100 text-coral-700 hover:bg-coral-100 px-4 py-2" variant="secondary">
                  <Leaf className="w-4 h-4 mr-2" />
                  Pengobatan Holistik Sesuai Syariat
                </Badge>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-gray-900"
              >
                Sehat Alami dengan{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-coral-500 via-coral-600 to-red-500">
                  Rafflesia Holistics
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0"
              >
                Pusat pengobatan holistik terpercaya dengan layanan bekam, pijat tradisional,
                terapi herbal, dan ruqyah syar&apos;iyyah. Sehat lahir batin dengan metode alami sesuai sunnah.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4 mb-8"
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" className="w-full sm:w-auto text-lg px-8 bg-gradient-to-r from-coral-500 to-coral-600 hover:from-coral-600 hover:to-coral-700 shadow-xl shadow-coral-500/30" asChild>
                    <Link href="/register">
                      Daftar Sekarang
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 border-coral-300 text-coral-700 hover:bg-coral-50 group" asChild>
                    <a href="#layanan">
                      <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                      Lihat Layanan
                    </a>
                  </Button>
                </motion.div>
              </motion.div>

              {/* Trust badges */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-muted-foreground"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-forest-500" />
                  <span>Terapis Bersertifikat</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-forest-500" />
                  <span>Peralatan Steril</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-forest-500" />
                  <span>8+ Tahun Pengalaman</span>
                </div>
              </motion.div>
            </div>

            {/* Hero Illustration */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hidden lg:block"
            >
              <div className="relative">
                <HeroIllustration className="w-full max-w-lg mx-auto drop-shadow-2xl" />

                {/* Floating stats cards */}
                <motion.div
                  className="absolute -left-4 top-1/4 bg-white rounded-xl shadow-lg p-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-coral-100 flex items-center justify-center">
                      <Users className="w-5 h-5 text-coral-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">
                        <AnimatedCounter target={1500} suffix="+" />
                      </p>
                      <p className="text-xs text-muted-foreground">Pasien Terlayani</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  className="absolute -right-4 bottom-1/4 bg-white rounded-xl shadow-lg p-4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-forest-100 flex items-center justify-center">
                      <Star className="w-5 h-5 text-forest-600 fill-forest-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">4.9</p>
                      <p className="text-xs text-muted-foreground">Rating Pelayanan</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Stats for mobile */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-12 lg:mt-16"
          >
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                variants={scaleIn}
                transition={{ duration: 0.5 }}
                className="text-center bg-white/80 backdrop-blur rounded-2xl p-4 md:p-6 shadow-sm border border-coral-100/50"
              >
                <p className="text-2xl md:text-4xl font-bold text-coral-600">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-xs md:text-sm text-muted-foreground mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <ChevronDown className="w-8 h-8 text-coral-400" />
          </motion.div>
        </motion.div>
      </section>

      {/* Services Section */}
      <AnimatedSection className="py-20 bg-white" id="layanan">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Badge className="mb-4 bg-coral-100 text-coral-700" variant="secondary">Layanan Kami</Badge>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-5xl font-bold mb-4 text-gray-900"
            >
              Layanan Kesehatan Holistik
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground max-w-2xl mx-auto"
            >
              Berbagai layanan pengobatan tradisional dan holistik untuk kesehatan lahir dan batin
            </motion.p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto"
          >
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Link href={service.href}>
                  <Card className="group h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer">
                    <CardContent className="p-0">
                      <div className="flex flex-col md:flex-row">
                        <div className={`w-full md:w-2/5 bg-gradient-to-br ${service.color} p-6 flex flex-col items-center justify-center text-white`}>
                          <motion.div
                            whileHover={{ rotate: 360, scale: 1.1 }}
                            transition={{ duration: 0.6 }}
                            className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mb-4"
                          >
                            <service.icon className="h-10 w-10" />
                          </motion.div>
                          <h3 className="text-xl font-bold text-center">{service.name}</h3>
                        </div>
                        <div className="w-full md:w-3/5 p-6">
                          <p className="text-muted-foreground text-sm mb-4">{service.desc}</p>
                          <ul className="space-y-2 mb-4">
                            {service.benefits.map((benefit, bidx) => (
                              <li key={bidx} className="flex items-center gap-2 text-sm">
                                <CheckCircle className="w-4 h-4 text-forest-500 flex-shrink-0" />
                                <span>{benefit}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="flex items-center text-coral-600 font-medium group-hover:underline">
                            <span>Pelajari lebih lanjut</span>
                            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Process/How It Works Section */}
      <AnimatedSection className="py-20 bg-gradient-to-br from-coral-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-coral-100 text-coral-700" variant="secondary">Cara Kerja</Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900">
              Langkah Menuju Kesembuhan
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Proses sederhana untuk memulai perjalanan sehat Anda bersama kami
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-4 gap-6 relative">
              {/* Connection line for desktop */}
              <div className="hidden md:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-coral-200 via-coral-400 to-coral-200" />

              {processSteps.map((step, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative"
                >
                  <div className="text-center">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="relative z-10 w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-coral-500 to-coral-600 flex items-center justify-center shadow-lg shadow-coral-500/30"
                    >
                      <step.icon className="w-8 h-8 text-white" />
                      <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center text-coral-600 font-bold text-sm">
                        {step.step}
                      </div>
                    </motion.div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-900">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* About / Why Choose Us */}
      <AnimatedSection className="py-20 bg-white" id="tentang">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInLeft}
              transition={{ duration: 0.6 }}
            >
              <Badge className="mb-4 bg-coral-100 text-coral-700" variant="secondary">Mengapa Kami?</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
                Kepercayaan Anda adalah Amanah Kami
              </h2>
              <p className="text-muted-foreground mb-8">
                Rafflesia Holistics hadir sebagai solusi pengobatan holistik yang menggabungkan
                kearifan tradisional dengan pendekatan modern. Kami berkomitmen memberikan
                pelayanan terbaik dengan tetap menjaga nilai-nilai islami.
              </p>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid sm:grid-cols-2 gap-4"
              >
                {whyChooseUs.map((item, idx) => (
                  <motion.div
                    key={idx}
                    variants={fadeInUp}
                    className="flex items-start gap-3 p-3 rounded-xl hover:bg-coral-50 transition-colors group"
                    whileHover={{ x: 5 }}
                  >
                    <motion.div
                      className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-coral-500 to-coral-600 flex items-center justify-center shadow-md"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <item.icon className="w-5 h-5 text-white" />
                    </motion.div>
                    <div>
                      <p className="font-medium text-gray-900 group-hover:text-coral-600 transition-colors">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInRight}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-coral-400 to-coral-500 rounded-3xl"
                animate={{ rotate: [3, 5, 3] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="relative bg-white rounded-3xl p-8 shadow-2xl">
                <div className="text-center">
                  <FloatingElement delay={0.5}>
                    <div className="w-28 h-28 mx-auto mb-6 rounded-full bg-white shadow-xl flex items-center justify-center overflow-hidden border-4 border-coral-100">
                      <Image
                        src="/logo.png"
                        alt="Rafflesia Holistics"
                        width={96}
                        height={96}
                        className="object-contain"
                      />
                    </div>
                  </FloatingElement>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Rafflesia Holistics</h3>
                  <p className="text-coral-600 font-medium mb-6">Sehat Alami, Berkah Ilahi</p>

                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-coral-600">8+</p>
                      <p className="text-xs text-muted-foreground">Tahun</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-coral-600">15+</p>
                      <p className="text-xs text-muted-foreground">Terapis</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-coral-600">1.5K+</p>
                      <p className="text-xs text-muted-foreground">Pasien</p>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <p className="text-sm text-muted-foreground italic">
                      &quot;Tidaklah Allah menurunkan penyakit melainkan Dia juga menurunkan obatnya&quot;
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">- HR. Bukhari</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      {/* Testimonials */}
      <AnimatedSection className="py-20 bg-gradient-to-br from-coral-50 to-orange-50" id="testimoni">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-coral-100 text-coral-700" variant="secondary">Testimoni</Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900">
              Apa Kata Mereka?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Pengalaman pasien yang telah merasakan manfaat layanan kami
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          >
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="h-full hover:shadow-2xl transition-all duration-300 bg-white border-0 shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-coral-500 to-coral-600" />
                  <CardContent className="pt-8">
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1 }}
                        >
                          <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                        </motion.div>
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-6 leading-relaxed">&quot;{testimonial.content}&quot;</p>
                    <div className="flex items-center gap-3">
                      <motion.div
                        className="w-12 h-12 rounded-full bg-gradient-to-br from-coral-500 to-coral-600 text-white flex items-center justify-center font-semibold shadow-lg"
                        whileHover={{ scale: 1.1 }}
                      >
                        {testimonial.avatar}
                      </motion.div>
                      <div>
                        <p className="font-semibold text-gray-900">{testimonial.name}</p>
                        <p className="text-sm text-coral-600">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Pricing Section */}
      <AnimatedSection className="py-20 bg-white" id="harga">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-coral-100 text-coral-700" variant="secondary">Harga</Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900">
              Paket Layanan Terjangkau
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Pilih paket yang sesuai dengan kebutuhan Anda
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          >
            {packages.map((pkg, idx) => (
              <motion.div
                key={idx}
                variants={scaleIn}
                whileHover={{ y: -10 }}
                className="relative"
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                    <Badge className="bg-gradient-to-r from-coral-500 to-coral-600 text-white px-4 py-1 shadow-lg">
                      Terpopuler
                    </Badge>
                  </div>
                )}
                <Card className={`h-full ${pkg.color} ${pkg.popular ? 'border-2 shadow-2xl' : 'shadow-lg'} hover:shadow-2xl transition-all duration-300`}>
                  <CardContent className="pt-8">
                    <div className="text-center mb-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{pkg.description}</p>
                      <div className="flex items-baseline justify-center gap-1">
                        <span className="text-sm text-muted-foreground">Rp</span>
                        <span className="text-4xl font-bold text-coral-600">{pkg.price}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{pkg.period}</p>
                    </div>

                    <ul className="space-y-3 mb-8">
                      {pkg.features.map((feature, fidx) => (
                        <li key={fidx} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-forest-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button
                      className={`w-full ${pkg.popular ? 'bg-gradient-to-r from-coral-500 to-coral-600 hover:from-coral-600 hover:to-coral-700' : ''}`}
                      variant={pkg.popular ? 'default' : 'outline'}
                      asChild
                    >
                      <a href="#kontak">
                        Pilih Paket
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <p className="text-center text-sm text-muted-foreground mt-8">
            *Harga dapat berubah sewaktu-waktu. Hubungi kami untuk penawaran khusus.
          </p>
        </div>
      </AnimatedSection>

      {/* FAQ Section */}
      <AnimatedSection className="py-20 bg-gradient-to-br from-coral-50 to-orange-50" id="faq">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-coral-100 text-coral-700" variant="secondary">FAQ</Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900">
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Temukan jawaban untuk pertanyaan umum tentang layanan kami
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Card className="shadow-lg border-0">
              <CardContent className="p-6 md:p-8">
                {faqs.map((faq, idx) => (
                  <FAQItem
                    key={idx}
                    question={faq.question}
                    answer={faq.answer}
                    isOpen={openFAQ === idx}
                    onClick={() => setOpenFAQ(openFAQ === idx ? null : idx)}
                  />
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </AnimatedSection>

      {/* Features/System Section */}
      <AnimatedSection className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-coral-100 text-coral-700" variant="secondary">Fitur Sistem</Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900">
              Sistem Manajemen Modern
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Dilengkapi dengan sistem manajemen klinik digital untuk pelayanan yang lebih baik
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
          >
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                variants={scaleIn}
                whileHover={{ y: -5 }}
              >
                <Card className="group h-full hover:shadow-xl transition-all duration-300 border-gray-100 overflow-hidden">
                  <CardContent className="pt-6 relative">
                    <motion.div
                      className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center mb-4 shadow-lg`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      <feature.icon className="h-7 w-7 text-white" />
                    </motion.div>
                    <h3 className="text-xl font-semibold mb-2 text-gray-900 group-hover:text-coral-600 transition-colors">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>

                    <motion.div
                      className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-coral-500 to-coral-600"
                      initial={{ width: 0 }}
                      whileHover={{ width: "100%" }}
                      transition={{ duration: 0.3 }}
                    />
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection className="py-20 bg-gradient-to-r from-coral-500 via-coral-600 to-red-500 text-white relative overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"
          animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"
          animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />

        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <FloatingElement>
              <motion.div
                className="w-24 h-24 mx-auto mb-6 rounded-full bg-white/20 backdrop-blur flex items-center justify-center overflow-hidden border-2 border-white/30"
                whileHover={{ scale: 1.1 }}
              >
                <Image
                  src="/logo.png"
                  alt="Rafflesia Holistics"
                  width={80}
                  height={80}
                  className="object-contain"
                />
              </motion.div>
            </FloatingElement>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Mulai Perjalanan Sehat Anda Bersama Kami
            </h2>
            <p className="text-lg mb-8 opacity-90">
              Daftar sekarang dan konsultasikan keluhan kesehatan Anda dengan terapis profesional kami.
              Konsultasi pertama <span className="font-bold underline">GRATIS!</span>
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" variant="secondary" className="w-full sm:w-auto text-lg px-8 bg-white text-coral-700 hover:bg-gray-100 shadow-xl" asChild>
                  <Link href="/register">
                    Daftar Gratis Sekarang
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 border-white/30 text-white hover:bg-white/10 backdrop-blur" asChild>
                  <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Chat WhatsApp
                  </a>
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Contact Section */}
      <AnimatedSection className="py-20 bg-white" id="kontak">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInLeft}
            >
              <Badge className="mb-4 bg-coral-100 text-coral-700" variant="secondary">Hubungi Kami</Badge>
              <h2 className="text-3xl font-bold mb-4 text-gray-900">Kunjungi Klinik Kami</h2>
              <p className="text-muted-foreground mb-8">
                Kami siap melayani Anda. Silakan hubungi atau kunjungi klinik kami untuk konsultasi.
              </p>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="space-y-4"
              >
                {[
                  { icon: MapPin, title: "Alamat", content: "Jl. Kesehatan Holistik No. 123, Jakarta Selatan" },
                  { icon: Phone, title: "WhatsApp", content: "+62 812-3456-7890" },
                  { icon: Mail, title: "Email", content: "info@rafflesiaholistics.id" },
                  { icon: Clock, title: "Jam Operasional", content: "Senin - Sabtu: 08:00 - 20:00 WIB", extra: "Minggu: 09:00 - 15:00 WIB" },
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    variants={fadeInUp}
                    className="flex items-center gap-4 p-4 rounded-xl hover:bg-coral-50 transition-colors group"
                    whileHover={{ x: 10 }}
                  >
                    <motion.div
                      className="w-12 h-12 rounded-full bg-gradient-to-br from-coral-500 to-coral-600 flex items-center justify-center shadow-md"
                      whileHover={{ scale: 1.1, rotate: 10 }}
                    >
                      <item.icon className="h-5 w-5 text-white" />
                    </motion.div>
                    <div>
                      <p className="font-medium text-gray-900">{item.title}</p>
                      <p className="text-muted-foreground">{item.content}</p>
                      {item.extra && <p className="text-muted-foreground">{item.extra}</p>}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInRight}
            >
              <Card className="border-coral-100 shadow-xl hover:shadow-2xl transition-shadow">
                <CardContent className="pt-6">
                  <h3 className="text-xl font-semibold mb-4 text-gray-900">Kirim Pesan</h3>
                  <form className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block text-gray-700">Nama</label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-background focus:ring-2 focus:ring-coral-500 focus:border-coral-500 outline-none transition-all"
                          placeholder="Nama Anda"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block text-gray-700">No. WhatsApp</label>
                        <input
                          type="tel"
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-background focus:ring-2 focus:ring-coral-500 focus:border-coral-500 outline-none transition-all"
                          placeholder="08xxxxxxxxxx"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block text-gray-700">Layanan yang Diminati</label>
                      <select
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-background focus:ring-2 focus:ring-coral-500 focus:border-coral-500 outline-none transition-all"
                      >
                        <option value="">Pilih layanan</option>
                        <option value="bekam">Bekam / Hijamah</option>
                        <option value="pijat">Pijat Tradisional</option>
                        <option value="herbal">Terapi Herbal</option>
                        <option value="ruqyah">Ruqyah Syar&apos;iyyah</option>
                        <option value="lainnya">Lainnya</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block text-gray-700">Pesan</label>
                      <textarea
                        rows={4}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-background resize-none focus:ring-2 focus:ring-coral-500 focus:border-coral-500 outline-none transition-all"
                        placeholder="Tulis keluhan atau pertanyaan Anda..."
                      />
                    </div>
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button className="w-full bg-gradient-to-r from-coral-500 to-coral-600 hover:from-coral-600 hover:to-coral-700 shadow-lg shadow-coral-500/25 py-6 text-lg">
                        Kirim Pesan
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </motion.div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  )
}
