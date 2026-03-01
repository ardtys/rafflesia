"use client"

import { useRef } from "react"
import Link from "next/link"
import { motion, useInView } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  HandHeart,
  CheckCircle,
  Clock,
  Shield,
  ArrowRight,
  Star,
  Footprints,
  Sparkles,
  Moon,
  Flame,
  Calendar,
  Phone,
  Heart,
  Zap,
} from "lucide-react"

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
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

function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={fadeInUp}
      transition={{ duration: 0.6 }}
      className={className}
    >
      {children}
    </motion.section>
  )
}

export default function PijatPage() {
  const benefits = [
    {
      icon: Heart,
      title: "Melancarkan Peredaran Darah",
      description: "Teknik pijat membantu melancarkan aliran darah ke seluruh tubuh"
    },
    {
      icon: Zap,
      title: "Menghilangkan Pegal & Nyeri",
      description: "Efektif untuk mengatasi pegal-pegal, nyeri otot, dan ketegangan"
    },
    {
      icon: Moon,
      title: "Meningkatkan Kualitas Tidur",
      description: "Relaksasi mendalam membantu tidur lebih nyenyak dan berkualitas"
    },
    {
      icon: Sparkles,
      title: "Mengurangi Stres",
      description: "Meredakan ketegangan mental dan memberikan ketenangan pikiran"
    },
    {
      icon: Flame,
      title: "Meningkatkan Metabolisme",
      description: "Membantu metabolisme tubuh berjalan lebih optimal"
    },
    {
      icon: Shield,
      title: "Meningkatkan Imunitas",
      description: "Pijat teratur dapat membantu memperkuat sistem kekebalan tubuh"
    },
  ]

  const services = [
    {
      name: "Pijat Refleksi",
      description: "Pijat pada titik-titik refleksi di telapak kaki dan tangan yang terhubung dengan organ tubuh.",
      duration: "60 menit",
      price: "Rp 120.000",
      icon: Footprints,
      color: "from-amber-500 to-orange-500",
      features: [
        "Titik refleksi kaki & tangan",
        "Melancarkan energi tubuh",
        "Deteksi masalah organ",
        "Relaksasi mendalam"
      ]
    },
    {
      name: "Pijat Tradisional Jawa",
      description: "Teknik pijat turun-temurun dari Jawa dengan sentuhan lembut hingga tekanan dalam.",
      duration: "90 menit",
      price: "Rp 150.000",
      icon: HandHeart,
      color: "from-coral-500 to-red-500",
      recommended: true,
      features: [
        "Full body massage",
        "Teknik urut tradisional",
        "Minyak herbal pilihan",
        "Cocok untuk semua usia"
      ]
    },
    {
      name: "Pijat Capek/Pegal",
      description: "Fokus pada area yang pegal dan tegang, cocok untuk pekerja kantoran.",
      duration: "45 menit",
      price: "Rp 85.000",
      icon: Zap,
      color: "from-blue-500 to-indigo-500",
      features: [
        "Fokus area masalah",
        "Punggung, bahu, leher",
        "Teknik deep tissue",
        "Cepat & efektif"
      ]
    },
    {
      name: "Pijat Ibu Hamil",
      description: "Pijat khusus untuk ibu hamil dengan teknik yang aman dan nyaman.",
      duration: "60 menit",
      price: "Rp 175.000",
      icon: Heart,
      color: "from-pink-500 to-rose-500",
      features: [
        "Posisi khusus bumil",
        "Teknik lembut & aman",
        "Mengurangi pegal hamil",
        "Terapis wanita"
      ]
    },
    {
      name: "Pijat Bayi",
      description: "Pijat lembut untuk bayi yang membantu tumbuh kembang dan kualitas tidur.",
      duration: "30 menit",
      price: "Rp 75.000",
      icon: Sparkles,
      color: "from-purple-500 to-violet-500",
      features: [
        "Untuk bayi 0-24 bulan",
        "Teknik SPA baby",
        "Meningkatkan nafsu makan",
        "Baby oil organik"
      ]
    },
    {
      name: "Pijat + Bekam Combo",
      description: "Kombinasi pijat relaksasi dengan terapi bekam untuk hasil maksimal.",
      duration: "120 menit",
      price: "Rp 225.000",
      icon: Star,
      color: "from-emerald-500 to-teal-500",
      features: [
        "Pijat full body",
        "Bekam kering/basah",
        "Minyak zaitun premium",
        "Paket hemat"
      ]
    },
  ]

  const techniques = [
    {
      name: "Effleurage",
      description: "Gerakan mengusap lembut untuk pemanasan dan relaksasi awal"
    },
    {
      name: "Petrissage",
      description: "Gerakan meremas dan mengangkat otot untuk melepas ketegangan"
    },
    {
      name: "Tapotement",
      description: "Gerakan menepuk ringan untuk stimulasi dan energi"
    },
    {
      name: "Friction",
      description: "Gerakan melingkar dalam untuk area yang tegang"
    },
  ]

  const faqs = [
    {
      q: "Apakah pijat cocok untuk semua orang?",
      a: "Ya, pijat cocok untuk hampir semua orang. Namun, untuk kondisi tertentu seperti demam tinggi, luka terbuka, atau penyakit kulit, sebaiknya konsultasikan dulu."
    },
    {
      q: "Berapa lama sekali sebaiknya pijat?",
      a: "Untuk pemeliharaan kesehatan, disarankan 2-4 kali sebulan. Untuk masalah spesifik, bisa lebih sering sesuai anjuran terapis."
    },
    {
      q: "Apakah ada terapis wanita?",
      a: "Ya, kami menyediakan terapis wanita untuk pasien wanita dan layanan khusus seperti pijat ibu hamil."
    },
    {
      q: "Apakah tersedia layanan panggilan ke rumah?",
      a: "Ya, kami menyediakan layanan home visit untuk area JABODETABEK dengan biaya tambahan sesuai jarak."
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-orange-50 to-coral-50" />
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-amber-200/40 rounded-full blur-3xl"
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-orange-200/40 rounded-full blur-3xl"
          animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
        />

        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="mb-6 bg-amber-100 text-amber-700 px-4 py-2" variant="secondary">
                <HandHeart className="w-4 h-4 mr-2" />
                Relaksasi & Kesehatan
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-gray-900"
            >
              Pijat{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-500">
                Tradisional
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
            >
              Nikmati sentuhan tangan terapis profesional dengan teknik pijat tradisional
              untuk menghilangkan pegal, stres, dan memulihkan energi tubuh.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center gap-4"
            >
              <Button size="lg" className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 shadow-lg" asChild>
                <Link href="/#kontak">
                  <Calendar className="mr-2 h-5 w-5" />
                  Booking Sekarang
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-amber-200 text-amber-700 hover:bg-amber-50" asChild>
                <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer">
                  <Phone className="mr-2 h-5 w-5" />
                  Konsultasi Gratis
                </a>
              </Button>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap items-center justify-center gap-6 mt-10 text-sm text-muted-foreground"
            >
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-500" />
                <span>Terapis Berpengalaman</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>Minyak Herbal Premium</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <span>1000+ Pelanggan Puas</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <AnimatedSection className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-amber-100 text-amber-700" variant="secondary">Manfaat</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Manfaat Pijat Tradisional
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Pijat tradisional memiliki banyak manfaat untuk kesehatan fisik dan mental
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {benefits.map((benefit, idx) => (
              <motion.div key={idx} variants={fadeInUp}>
                <Card className="h-full hover:shadow-lg transition-shadow border-gray-100 group">
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <benefit.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-900">{benefit.title}</h3>
                    <p className="text-muted-foreground text-sm">{benefit.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Services Section */}
      <AnimatedSection className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-amber-100 text-amber-700" variant="secondary">Layanan</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Pilihan Layanan Pijat
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Berbagai jenis pijat untuk memenuhi kebutuhan Anda
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative"
              >
                {service.recommended && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                    <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg">
                      Terpopuler
                    </Badge>
                  </div>
                )}
                <Card className={`h-full ${service.recommended ? 'border-2 border-amber-500 shadow-xl' : 'border-gray-200'}`}>
                  <CardContent className="pt-8">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4`}>
                      <service.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-gray-900">{service.name}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{service.description}</p>

                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        {service.duration}
                      </div>
                    </div>

                    <div className="text-2xl font-bold text-amber-600 mb-4">{service.price}</div>

                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, fidx) => (
                        <li key={fidx} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <Button
                      className={`w-full ${service.recommended ? 'bg-gradient-to-r from-amber-500 to-orange-500' : ''}`}
                      variant={service.recommended ? 'default' : 'outline'}
                      asChild
                    >
                      <Link href="/#kontak">
                        Pilih Layanan
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Techniques Section */}
      <AnimatedSection className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-amber-100 text-amber-700" variant="secondary">Teknik</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Teknik Pijat Kami
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {techniques.map((tech, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="h-full text-center border-gray-100 hover:shadow-md transition-shadow">
                  <CardContent className="pt-6">
                    <h3 className="font-semibold text-gray-900 mb-2">{tech.name}</h3>
                    <p className="text-muted-foreground text-sm">{tech.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* FAQ Section */}
      <AnimatedSection className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-amber-100 text-amber-700" variant="secondary">FAQ</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Pertanyaan Seputar Pijat
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="border-gray-100">
                  <CardContent className="pt-6">
                    <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                    <p className="text-muted-foreground text-sm">{faq.a}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-amber-500 to-orange-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Hilangkan Pegal & Stres Anda
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Booking sekarang dan rasakan relaksasi mendalam bersama terapis profesional kami
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" variant="secondary" className="bg-white text-amber-600 hover:bg-gray-100" asChild>
              <Link href="/#kontak">
                <Calendar className="mr-2 h-5 w-5" />
                Booking Sekarang
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10" asChild>
              <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer">
                <Phone className="mr-2 h-5 w-5" />
                Hubungi Kami
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
