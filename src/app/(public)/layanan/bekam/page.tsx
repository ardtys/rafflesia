"use client"

import { useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, useInView } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Heart,
  CheckCircle,
  Clock,
  Shield,
  ArrowRight,
  Star,
  AlertTriangle,
  Droplets,
  Target,
  Zap,
  Calendar,
  Phone,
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

export default function BekamPage() {
  const benefits = [
    {
      icon: Droplets,
      title: "Detoksifikasi Tubuh",
      description: "Mengeluarkan darah kotor dan racun dari tubuh untuk membersihkan sistem peredaran darah"
    },
    {
      icon: Heart,
      title: "Melancarkan Peredaran Darah",
      description: "Meningkatkan sirkulasi darah ke seluruh tubuh sehingga organ berfungsi optimal"
    },
    {
      icon: Target,
      title: "Meredakan Nyeri",
      description: "Efektif untuk mengatasi nyeri otot, sendi, punggung, migrain, dan sakit kepala"
    },
    {
      icon: Zap,
      title: "Meningkatkan Energi",
      description: "Tubuh terasa lebih segar, ringan, dan berenergi setelah terapi"
    },
    {
      icon: Shield,
      title: "Meningkatkan Imunitas",
      description: "Memperkuat sistem kekebalan tubuh untuk melawan penyakit"
    },
    {
      icon: Star,
      title: "Sunnah Rasulullah",
      description: "Terapi yang dianjurkan dalam Islam dan terbukti berkhasiat sejak zaman dahulu"
    },
  ]

  const types = [
    {
      name: "Bekam Basah (Hijamah)",
      description: "Terapi dengan mengeluarkan darah kotor melalui sayatan kecil di kulit. Lebih efektif untuk detoksifikasi mendalam.",
      duration: "60-90 menit",
      price: "Rp 150.000",
      recommended: true,
      features: [
        "Detoksifikasi maksimal",
        "Cocok untuk penyakit kronis",
        "8-12 titik bekam",
        "Termasuk minyak zaitun"
      ]
    },
    {
      name: "Bekam Kering",
      description: "Terapi tanpa pengeluaran darah, hanya menggunakan kop untuk menarik jaringan. Cocok untuk pemula.",
      duration: "30-45 menit",
      price: "Rp 100.000",
      recommended: false,
      features: [
        "Tanpa sayatan",
        "Relaksasi otot",
        "6-10 titik bekam",
        "Cocok untuk pemula"
      ]
    },
    {
      name: "Bekam Sliding",
      description: "Kombinasi bekam dengan gerakan sliding menggunakan minyak. Efektif untuk area yang luas.",
      duration: "45-60 menit",
      price: "Rp 125.000",
      recommended: false,
      features: [
        "Efek pijat + bekam",
        "Area punggung luas",
        "Melancarkan limfatik",
        "Relaksasi mendalam"
      ]
    },
  ]

  const process = [
    {
      step: 1,
      title: "Konsultasi & Anamnesa",
      description: "Terapis akan bertanya tentang riwayat kesehatan, keluhan, dan kondisi Anda saat ini."
    },
    {
      step: 2,
      title: "Penentuan Titik Bekam",
      description: "Terapis menentukan titik-titik bekam berdasarkan keluhan dan kondisi tubuh Anda."
    },
    {
      step: 3,
      title: "Sterilisasi",
      description: "Area bekam dibersihkan dan peralatan disterilkan untuk menjamin keamanan."
    },
    {
      step: 4,
      title: "Proses Bekam",
      description: "Kop dipasang dan darah kotor dikeluarkan (untuk bekam basah) dengan teknik yang benar."
    },
    {
      step: 5,
      title: "Perawatan Pasca Bekam",
      description: "Luka ditutup dengan minyak zaitun/habbatussauda dan dibalut dengan benar."
    },
    {
      step: 6,
      title: "Edukasi & Saran",
      description: "Terapis memberikan saran pasca terapi dan jadwal bekam selanjutnya."
    },
  ]

  const contraindications = [
    "Hemofilia atau gangguan pembekuan darah",
    "Sedang mengonsumsi obat pengencer darah",
    "Ibu hamil (area tertentu)",
    "Tekanan darah sangat rendah",
    "Anemia berat",
    "Kondisi kulit yang terinfeksi"
  ]

  const faqs = [
    {
      q: "Apakah bekam sakit?",
      a: "Rasa yang dirasakan hanya seperti dicubit ringan saat kop ditarik. Setelah terapi, tubuh akan terasa lebih ringan dan segar."
    },
    {
      q: "Berapa lama sekali sebaiknya bekam?",
      a: "Untuk pemeliharaan kesehatan, disarankan 1-2 bulan sekali. Untuk pengobatan, bisa lebih sering sesuai anjuran terapis."
    },
    {
      q: "Apakah ada efek samping?",
      a: "Efek samping minimal. Mungkin ada lebam ringan yang akan hilang dalam 3-7 hari. Beberapa orang merasa lelah sesaat setelah terapi."
    },
    {
      q: "Kapan waktu terbaik untuk bekam?",
      a: "Waktu terbaik adalah tanggal 17, 19, 21 bulan Hijriyah (sesuai hadits). Namun, bekam bisa dilakukan kapan saja sesuai kebutuhan."
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-50 via-coral-50 to-orange-50" />
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-red-200/40 rounded-full blur-3xl"
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-coral-200/40 rounded-full blur-3xl"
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
              <Badge className="mb-6 bg-red-100 text-red-700 px-4 py-2" variant="secondary">
                <Heart className="w-4 h-4 mr-2" />
                Layanan Unggulan
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-gray-900"
            >
              Bekam &{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-coral-500">
                Hijamah
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
            >
              Terapi bekam profesional sesuai sunnah Rasulullah SAW untuk detoksifikasi,
              melancarkan peredaran darah, dan menyembuhkan berbagai penyakit.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center gap-4"
            >
              <Button size="lg" className="bg-gradient-to-r from-red-500 to-coral-500 hover:from-red-600 hover:to-coral-600 shadow-lg" asChild>
                <Link href="/#kontak">
                  <Calendar className="mr-2 h-5 w-5" />
                  Buat Janji Sekarang
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-red-200 text-red-700 hover:bg-red-50" asChild>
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
                <span>Terapis Bersertifikat</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>Peralatan Steril</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <span>4.9/5 Rating</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <AnimatedSection className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-red-100 text-red-700" variant="secondary">Manfaat Bekam</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Mengapa Harus Bekam?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Bekam memiliki banyak manfaat untuk kesehatan fisik dan spiritual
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
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-coral-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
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

      {/* Types Section */}
      <AnimatedSection className="py-20 bg-gradient-to-br from-red-50 to-coral-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-red-100 text-red-700" variant="secondary">Jenis Layanan</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Pilih Jenis Bekam
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Kami menyediakan berbagai jenis bekam sesuai kebutuhan Anda
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {types.map((type, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative"
              >
                {type.recommended && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                    <Badge className="bg-gradient-to-r from-red-500 to-coral-500 text-white shadow-lg">
                      Paling Populer
                    </Badge>
                  </div>
                )}
                <Card className={`h-full ${type.recommended ? 'border-2 border-red-500 shadow-xl' : 'border-gray-200'}`}>
                  <CardContent className="pt-8">
                    <h3 className="text-xl font-bold mb-2 text-gray-900">{type.name}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{type.description}</p>

                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        {type.duration}
                      </div>
                    </div>

                    <div className="text-2xl font-bold text-red-600 mb-4">{type.price}</div>

                    <ul className="space-y-2 mb-6">
                      {type.features.map((feature, fidx) => (
                        <li key={fidx} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <Button
                      className={`w-full ${type.recommended ? 'bg-gradient-to-r from-red-500 to-coral-500' : ''}`}
                      variant={type.recommended ? 'default' : 'outline'}
                      asChild
                    >
                      <Link href="/#kontak">
                        Pilih Paket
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

      {/* Process Section */}
      <AnimatedSection className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-red-100 text-red-700" variant="secondary">Prosedur</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Proses Terapi Bekam
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Kami mengikuti prosedur standar untuk keamanan dan kenyamanan Anda
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {process.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-red-500 to-coral-500 flex items-center justify-center text-white font-bold">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Contraindications */}
      <AnimatedSection className="py-20 bg-amber-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-start gap-4 p-6 bg-white rounded-2xl shadow-lg border border-amber-200">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Kontraindikasi Bekam</h3>
                <p className="text-muted-foreground mb-4">
                  Bekam tidak disarankan untuk kondisi berikut:
                </p>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {contraindications.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* FAQ Section */}
      <AnimatedSection className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-red-100 text-red-700" variant="secondary">FAQ</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Pertanyaan Seputar Bekam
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
      <section className="py-20 bg-gradient-to-r from-red-500 to-coral-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Siap Merasakan Manfaat Bekam?
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Konsultasi GRATIS dengan terapis kami dan rasakan tubuh lebih sehat & segar
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" variant="secondary" className="bg-white text-red-600 hover:bg-gray-100" asChild>
              <Link href="/#kontak">
                <Calendar className="mr-2 h-5 w-5" />
                Buat Janji Sekarang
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
