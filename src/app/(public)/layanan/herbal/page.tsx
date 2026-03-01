"use client"

import { useRef } from "react"
import Link from "next/link"
import { motion, useInView } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Leaf,
  CheckCircle,
  Shield,
  ArrowRight,
  Star,
  Droplets,
  Heart,
  Sparkles,
  Sun,
  Calendar,
  Phone,
  Flame,
  Apple,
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

export default function HerbalPage() {
  const products = [
    {
      name: "Habbatussauda (Jintan Hitam)",
      description: "Obat segala penyakit kecuali kematian. Meningkatkan imunitas, anti-inflamasi, dan antioksidan.",
      benefits: ["Meningkatkan daya tahan tubuh", "Anti-inflamasi alami", "Menjaga kesehatan jantung", "Mengontrol gula darah"],
      icon: Star,
      color: "from-gray-700 to-gray-900",
      hadits: "HR. Bukhari & Muslim"
    },
    {
      name: "Madu Murni",
      description: "Di dalamnya terdapat obat bagi manusia. Sumber energi alami dan penyembuh berbagai penyakit.",
      benefits: ["Sumber energi alami", "Antibakteri & antivirus", "Menyembuhkan luka", "Meredakan batuk & flu"],
      icon: Droplets,
      color: "from-amber-500 to-yellow-500",
      hadits: "QS. An-Nahl: 69"
    },
    {
      name: "Minyak Zaitun",
      description: "Pohon yang diberkahi. Baik untuk diminum maupun dioleskan untuk kesehatan kulit dan tubuh.",
      benefits: ["Kesehatan jantung", "Antioksidan tinggi", "Melembabkan kulit", "Anti-penuaan"],
      icon: Leaf,
      color: "from-green-500 to-emerald-500",
      hadits: "HR. Tirmidzi"
    },
    {
      name: "Kurma Ajwa",
      description: "Kurma dari surga yang melindungi dari racun dan sihir. Sumber nutrisi lengkap.",
      benefits: ["Energi instan", "Kaya serat & mineral", "Menjaga kesehatan otak", "Baik untuk ibu hamil"],
      icon: Apple,
      color: "from-amber-700 to-amber-900",
      hadits: "HR. Muslim"
    },
    {
      name: "Air Zam-zam",
      description: "Air yang diberkahi dari Mekkah. Menyembuhkan sesuai niat yang diminum.",
      benefits: ["Meningkatkan energi", "Detoksifikasi alami", "Menyembuhkan penyakit", "Berkah spiritual"],
      icon: Droplets,
      color: "from-blue-500 to-cyan-500",
      hadits: "HR. Muslim"
    },
    {
      name: "Senna (Daun Jati Belanda)",
      description: "Tumbuhan pembersih usus yang direkomendasikan Rasulullah untuk pencernaan.",
      benefits: ["Melancarkan BAB", "Membersihkan usus", "Detoksifikasi", "Menurunkan berat badan"],
      icon: Leaf,
      color: "from-lime-500 to-green-500",
      hadits: "HR. Tirmidzi & Ibnu Majah"
    },
  ]

  const packages = [
    {
      name: "Paket Imunitas",
      description: "Untuk meningkatkan daya tahan tubuh",
      price: "Rp 250.000",
      items: [
        "Habbatussauda 100 kapsul",
        "Madu Murni 250ml",
        "Panduan konsumsi"
      ],
      color: "border-green-500"
    },
    {
      name: "Paket Detox",
      description: "Membersihkan racun dalam tubuh",
      price: "Rp 350.000",
      items: [
        "Senna 60 kapsul",
        "Minyak Zaitun 250ml",
        "Madu Murni 250ml",
        "Jadwal detox 7 hari"
      ],
      recommended: true,
      color: "border-emerald-500"
    },
    {
      name: "Paket Premium Thibbun Nabawi",
      description: "Paket lengkap pengobatan Nabi",
      price: "Rp 550.000",
      items: [
        "Habbatussauda 100 kapsul",
        "Madu Murni 500ml",
        "Minyak Zaitun 250ml",
        "Kurma Ajwa 250gr",
        "Konsultasi dengan terapis"
      ],
      color: "border-amber-500"
    },
  ]

  const principles = [
    {
      icon: Sun,
      title: "Pencegahan Lebih Utama",
      description: "Menjaga kesehatan sebelum sakit dengan pola hidup sehat dan konsumsi herbal rutin"
    },
    {
      icon: Leaf,
      title: "Alami & Tanpa Efek Samping",
      description: "Menggunakan bahan-bahan alami yang tidak menimbulkan efek samping berbahaya"
    },
    {
      icon: Heart,
      title: "Holistik (Menyeluruh)",
      description: "Mengobati akar penyakit, bukan hanya gejala, dengan pendekatan fisik dan spiritual"
    },
    {
      icon: Sparkles,
      title: "Disertai Doa & Ikhtiar",
      description: "Pengobatan diiringi dengan doa dan tawakal kepada Allah sebagai penyembuh sejati"
    },
  ]

  const faqs = [
    {
      q: "Apa itu Thibbun Nabawi?",
      a: "Thibbun Nabawi adalah metode pengobatan yang diajarkan oleh Rasulullah SAW, menggunakan bahan-bahan alami seperti madu, habbatussauda, minyak zaitun, dan herbal lainnya yang disebutkan dalam Al-Quran dan Hadits."
    },
    {
      q: "Apakah herbal bisa dikonsumsi bersamaan dengan obat dokter?",
      a: "Sebaiknya konsultasikan dengan terapis kami. Beberapa herbal bisa dikonsumsi bersamaan, namun ada yang perlu jeda waktu tertentu untuk menghindari interaksi."
    },
    {
      q: "Berapa lama sampai terasa manfaatnya?",
      a: "Setiap orang berbeda. Umumnya, untuk pemeliharaan kesehatan terasa dalam 2-4 minggu konsumsi rutin. Untuk pengobatan spesifik, bisa lebih lama tergantung kondisi."
    },
    {
      q: "Apakah aman untuk ibu hamil dan menyusui?",
      a: "Beberapa herbal seperti madu dan kurma aman untuk ibu hamil. Namun, untuk herbal lainnya, sebaiknya konsultasikan dengan terapis atau bidan Anda."
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50" />
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-green-200/40 rounded-full blur-3xl"
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-200/40 rounded-full blur-3xl"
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
              <Badge className="mb-6 bg-green-100 text-green-700 px-4 py-2" variant="secondary">
                <Leaf className="w-4 h-4 mr-2" />
                Pengobatan Alami
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-gray-900"
            >
              Herbal &{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-500">
                Thibbun Nabawi
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
            >
              Pengobatan dengan ramuan herbal alami dan metode Thibbun Nabawi sesuai
              tuntunan Rasulullah SAW. 100% alami, tanpa efek samping.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center gap-4"
            >
              <Button size="lg" className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 shadow-lg" asChild>
                <Link href="/#kontak">
                  <Calendar className="mr-2 h-5 w-5" />
                  Konsultasi Sekarang
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-green-200 text-green-700 hover:bg-green-50" asChild>
                <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer">
                  <Phone className="mr-2 h-5 w-5" />
                  Pesan Produk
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
                <span>100% Alami</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>Sesuai Sunnah</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <span>Produk Berkualitas</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Principles Section */}
      <AnimatedSection className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-green-100 text-green-700" variant="secondary">Prinsip</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Prinsip Thibbun Nabawi
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Dasar-dasar pengobatan cara Nabi yang menjadi pedoman kami
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {principles.map((principle, idx) => (
              <motion.div key={idx} variants={fadeInUp}>
                <Card className="h-full hover:shadow-lg transition-shadow border-gray-100 group text-center">
                  <CardContent className="pt-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform">
                      <principle.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-900">{principle.title}</h3>
                    <p className="text-muted-foreground text-sm">{principle.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Products Section */}
      <AnimatedSection className="py-20 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-green-100 text-green-700" variant="secondary">Produk Herbal</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Herbal Berkhasiat dari Sunnah
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Produk-produk herbal yang disebutkan dalam Al-Quran dan Hadits
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="h-full border-gray-200 hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${product.color} flex items-center justify-center mb-4`}>
                      <product.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-gray-900">{product.name}</h3>
                    <p className="text-muted-foreground text-sm mb-3">{product.description}</p>
                    <Badge variant="outline" className="mb-4 text-xs">{product.hadits}</Badge>

                    <ul className="space-y-2">
                      {product.benefits.map((benefit, bidx) => (
                        <li key={bidx} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Packages Section */}
      <AnimatedSection className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-green-100 text-green-700" variant="secondary">Paket</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Paket Herbal Pilihan
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Paket herbal terbaik untuk kebutuhan Anda
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {packages.map((pkg, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative"
              >
                {pkg.recommended && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                    <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg">
                      Terlaris
                    </Badge>
                  </div>
                )}
                <Card className={`h-full ${pkg.recommended ? 'border-2 border-green-500 shadow-xl' : 'border-gray-200'}`}>
                  <CardContent className="pt-8">
                    <h3 className="text-xl font-bold mb-2 text-gray-900">{pkg.name}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{pkg.description}</p>

                    <div className="text-3xl font-bold text-green-600 mb-6">{pkg.price}</div>

                    <ul className="space-y-3 mb-6">
                      {pkg.items.map((item, iidx) => (
                        <li key={iidx} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <Button
                      className={`w-full ${pkg.recommended ? 'bg-gradient-to-r from-green-500 to-emerald-500' : ''}`}
                      variant={pkg.recommended ? 'default' : 'outline'}
                      asChild
                    >
                      <Link href="/#kontak">
                        Pesan Sekarang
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

      {/* FAQ Section */}
      <AnimatedSection className="py-20 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-green-100 text-green-700" variant="secondary">FAQ</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Pertanyaan Seputar Herbal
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
      <section className="py-20 bg-gradient-to-r from-green-500 to-emerald-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Sehat dengan Cara Nabi
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Konsultasikan kebutuhan herbal Anda dengan terapis kami dan dapatkan rekomendasi terbaik
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" variant="secondary" className="bg-white text-green-600 hover:bg-gray-100" asChild>
              <Link href="/#kontak">
                <Calendar className="mr-2 h-5 w-5" />
                Konsultasi Gratis
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10" asChild>
              <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer">
                <Phone className="mr-2 h-5 w-5" />
                Pesan Produk
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
