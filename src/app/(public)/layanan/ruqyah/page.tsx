"use client"

import { useRef } from "react"
import Link from "next/link"
import { motion, useInView } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Sparkles,
  CheckCircle,
  Shield,
  ArrowRight,
  Star,
  Heart,
  BookOpen,
  Sun,
  Moon,
  Calendar,
  Phone,
  AlertTriangle,
  Users,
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

export default function RuqyahPage() {
  const benefits = [
    {
      icon: Shield,
      title: "Perlindungan dari Gangguan Jin",
      description: "Ruqyah membantu melindungi diri dari gangguan jin, sihir, dan 'ain (mata hasad)"
    },
    {
      icon: Heart,
      title: "Ketenangan Hati",
      description: "Bacaan Al-Quran memberikan ketenangan dan kedamaian dalam hati"
    },
    {
      icon: Sun,
      title: "Penyembuhan Penyakit",
      description: "Ruqyah dapat membantu menyembuhkan penyakit fisik dan non-medis"
    },
    {
      icon: Sparkles,
      title: "Membersihkan Diri",
      description: "Membersihkan diri dari pengaruh negatif dan energi buruk"
    },
    {
      icon: BookOpen,
      title: "Mendekatkan Diri kepada Allah",
      description: "Ruqyah adalah ibadah yang mendekatkan diri kepada Allah SWT"
    },
    {
      icon: Star,
      title: "Sesuai Sunnah Rasulullah",
      description: "Metode yang diajarkan dan dipraktikkan oleh Nabi Muhammad SAW"
    },
  ]

  const services = [
    {
      name: "Ruqyah Mandiri (Self Ruqyah)",
      description: "Bimbingan ruqyah mandiri yang bisa dilakukan sendiri di rumah dengan panduan terapis.",
      duration: "60 menit",
      price: "Rp 100.000",
      features: [
        "Konsultasi masalah",
        "Panduan bacaan ruqyah",
        "Doa-doa perlindungan",
        "Modul ruqyah mandiri"
      ]
    },
    {
      name: "Ruqyah Syar'iyyah",
      description: "Ruqyah langsung oleh terapis dengan bacaan ayat-ayat Al-Quran dan doa ma'tsur.",
      duration: "90-120 menit",
      price: "Rp 200.000",
      recommended: true,
      features: [
        "Diagnosa spiritual",
        "Bacaan ayat ruqyah",
        "Doa dan dzikir",
        "Saran pasca ruqyah"
      ]
    },
    {
      name: "Ruqyah + Bekam Combo",
      description: "Kombinasi ruqyah syar'iyyah dengan terapi bekam untuk penyembuhan maksimal.",
      duration: "150-180 menit",
      price: "Rp 325.000",
      features: [
        "Ruqyah syar'iyyah lengkap",
        "Bekam basah 8-12 titik",
        "Minyak zaitun ruqyah",
        "Follow up konsultasi"
      ]
    },
    {
      name: "Ruqyah Rumah/Tempat Usaha",
      description: "Ruqyah untuk membersihkan rumah atau tempat usaha dari gangguan gaib.",
      duration: "60-90 menit",
      price: "Rp 350.000",
      features: [
        "Diagnosa tempat",
        "Pembacaan ayat di setiap ruangan",
        "Air ruqyah untuk penggunaan",
        "Saran spiritual tempat"
      ]
    },
  ]

  const process = [
    {
      step: 1,
      title: "Konsultasi Awal",
      description: "Terapis akan mendengarkan keluhan dan melakukan diagnosa spiritual terhadap kondisi Anda."
    },
    {
      step: 2,
      title: "Edukasi & Persiapan",
      description: "Penjelasan tentang ruqyah dan persiapan mental/spiritual sebelum proses dimulai."
    },
    {
      step: 3,
      title: "Pembacaan Al-Quran",
      description: "Terapis membacakan ayat-ayat ruqyah dari Al-Quran dengan tartil dan khusyuk."
    },
    {
      step: 4,
      title: "Doa & Dzikir",
      description: "Dilanjutkan dengan doa-doa ma'tsur dan dzikir perlindungan sesuai sunnah."
    },
    {
      step: 5,
      title: "Evaluasi & Saran",
      description: "Terapis memberikan evaluasi dan saran untuk menjaga kondisi spiritual Anda."
    },
  ]

  const indications = [
    "Sering mimpi buruk atau gelisah saat tidur",
    "Merasa ada yang mengikuti atau mengawasi",
    "Sering marah, sedih, atau emosi tidak stabil tanpa sebab",
    "Badan terasa berat, pegal, atau sakit tanpa sebab medis",
    "Hubungan rumah tangga atau pekerjaan sering bermasalah",
    "Usaha atau rezeki terasa terhambat",
    "Sering sakit yang tidak sembuh dengan pengobatan medis",
    "Fobia atau ketakutan berlebihan tanpa sebab jelas"
  ]

  const principles = [
    {
      title: "Hanya dengan Al-Quran & Doa Ma'tsur",
      description: "Tidak menggunakan jimat, jampi-jampi, atau hal-hal yang bertentangan dengan syariat"
    },
    {
      title: "Tidak Meminta Bantuan Jin",
      description: "Ruqyah syar'iyyah tidak melibatkan bantuan jin atau makhluk gaib lainnya"
    },
    {
      title: "Menjaga Adab & Kehormatan",
      description: "Terapis menjaga adab, terutama untuk pasien wanita didampingi mahram"
    },
    {
      title: "Tawakal kepada Allah",
      description: "Kesembuhan hanya dari Allah, ruqyah adalah ikhtiar dan sarana"
    },
  ]

  const faqs = [
    {
      q: "Apa itu Ruqyah Syar'iyyah?",
      a: "Ruqyah Syar'iyyah adalah terapi spiritual islami dengan membacakan ayat-ayat Al-Quran dan doa-doa yang diajarkan Rasulullah SAW untuk menyembuhkan penyakit, baik fisik maupun non-fisik."
    },
    {
      q: "Apakah ruqyah menyakitkan?",
      a: "Proses ruqyah tidak menyakitkan. Yang dibacakan adalah ayat suci Al-Quran. Reaksi yang muncul adalah dari gangguan yang ada dalam tubuh, bukan dari ruqyah itu sendiri."
    },
    {
      q: "Berapa kali ruqyah diperlukan?",
      a: "Tergantung kondisi masing-masing. Ada yang cukup sekali, ada yang perlu beberapa kali. Yang terpenting adalah menjaga amalan sehari-hari setelah ruqyah."
    },
    {
      q: "Apakah wanita harus didampingi mahram?",
      a: "Sangat disarankan untuk wanita didampingi mahram (suami, ayah, saudara laki-laki). Kami juga menyediakan terapis wanita untuk pasien wanita."
    },
    {
      q: "Apa yang harus dipersiapkan sebelum ruqyah?",
      a: "Niatkan untuk berobat dengan cara yang halal, berwudhu, dan siapkan mental untuk menerima ayat-ayat Al-Quran. Hindari membawa jimat atau benda-benda syirik."
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50" />
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-emerald-200/40 rounded-full blur-3xl"
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-teal-200/40 rounded-full blur-3xl"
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
              <Badge className="mb-6 bg-emerald-100 text-emerald-700 px-4 py-2" variant="secondary">
                <Sparkles className="w-4 h-4 mr-2" />
                Terapi Spiritual Islami
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-gray-900"
            >
              Ruqyah{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-500">
                Syar&apos;iyyah
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
            >
              Terapi spiritual islami sesuai sunnah Rasulullah SAW dengan bacaan
              ayat-ayat Al-Quran untuk penyembuhan fisik dan spiritual.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center gap-4"
            >
              <Button size="lg" className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 shadow-lg" asChild>
                <Link href="/#kontak">
                  <Calendar className="mr-2 h-5 w-5" />
                  Daftar Ruqyah
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-emerald-200 text-emerald-700 hover:bg-emerald-50" asChild>
                <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer">
                  <Phone className="mr-2 h-5 w-5" />
                  Konsultasi Dulu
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
                <BookOpen className="w-5 h-5 text-emerald-500" />
                <span>100% Sesuai Syariat</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-emerald-500" />
                <span>Terapis Bersertifikat</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-emerald-500" />
                <span>Terapis Pria & Wanita</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What is Ruqyah Section */}
      <AnimatedSection className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-emerald-100 text-emerald-700" variant="secondary">Tentang Ruqyah</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
                Apa itu Ruqyah Syar&apos;iyyah?
              </h2>
            </div>

            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="mb-4">
                <strong className="text-gray-900">Ruqyah Syar&apos;iyyah</strong> adalah metode pengobatan spiritual dalam Islam yang menggunakan bacaan ayat-ayat Al-Quran, doa-doa, dan dzikir yang diajarkan oleh Rasulullah SAW untuk menyembuhkan berbagai penyakit, baik yang bersifat fisik maupun non-fisik (gangguan jin, sihir, &apos;ain).
              </p>
              <p className="mb-4">
                Dalil ruqyah terdapat dalam hadits Nabi SAW:
              </p>
              <blockquote className="border-l-4 border-emerald-500 pl-4 italic bg-emerald-50 p-4 rounded-r-lg">
                &quot;Tidak mengapa dengan ruqyah selama tidak mengandung kesyirikan.&quot;
                <footer className="text-sm mt-2 not-italic">— HR. Muslim</footer>
              </blockquote>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Benefits Section */}
      <AnimatedSection className="py-20 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-emerald-100 text-emerald-700" variant="secondary">Manfaat</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Manfaat Ruqyah Syar&apos;iyyah
            </h2>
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
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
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

      {/* Indications Section */}
      <AnimatedSection className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-emerald-100 text-emerald-700" variant="secondary">Indikasi</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
                Tanda-tanda Perlu Ruqyah
              </h2>
              <p className="text-muted-foreground">
                Beberapa kondisi yang mungkin memerlukan terapi ruqyah:
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {indications.map((indication, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex items-start gap-3 p-4 rounded-lg bg-emerald-50 border border-emerald-100"
                >
                  <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{indication}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Services Section */}
      <AnimatedSection className="py-20 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-emerald-100 text-emerald-700" variant="secondary">Layanan</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Pilihan Layanan Ruqyah
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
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
                    <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg">
                      Paling Diminati
                    </Badge>
                  </div>
                )}
                <Card className={`h-full ${service.recommended ? 'border-2 border-emerald-500 shadow-xl' : 'border-gray-200'}`}>
                  <CardContent className="pt-8">
                    <h3 className="text-xl font-bold mb-2 text-gray-900">{service.name}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{service.description}</p>

                    <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                      <span>{service.duration}</span>
                    </div>

                    <div className="text-2xl font-bold text-emerald-600 mb-4">{service.price}</div>

                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, fidx) => (
                        <li key={fidx} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <Button
                      className={`w-full ${service.recommended ? 'bg-gradient-to-r from-emerald-500 to-teal-500' : ''}`}
                      variant={service.recommended ? 'default' : 'outline'}
                      asChild
                    >
                      <Link href="/#kontak">
                        Daftar Sekarang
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
            <Badge className="mb-4 bg-emerald-100 text-emerald-700" variant="secondary">Proses</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Tahapan Ruqyah
            </h2>
          </div>

          <div className="max-w-3xl mx-auto">
            {process.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex gap-4 mb-6"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold">
                  {item.step}
                </div>
                <div className="flex-1 pb-6 border-b border-gray-100 last:border-0">
                  <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Principles Section */}
      <AnimatedSection className="py-20 bg-emerald-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-emerald-800 text-emerald-100" variant="secondary">Prinsip Kami</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ruqyah Sesuai Syariat
            </h2>
            <p className="text-emerald-100/80 max-w-2xl mx-auto">
              Kami berkomitmen menjalankan ruqyah sesuai tuntunan Rasulullah SAW
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {principles.map((principle, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 rounded-xl bg-emerald-800/50 border border-emerald-700"
              >
                <h3 className="font-semibold text-lg mb-2">{principle.title}</h3>
                <p className="text-emerald-100/70 text-sm">{principle.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* FAQ Section */}
      <AnimatedSection className="py-20 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-emerald-100 text-emerald-700" variant="secondary">FAQ</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Pertanyaan Seputar Ruqyah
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
      <section className="py-20 bg-gradient-to-r from-emerald-500 to-teal-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Sehat Lahir & Batin dengan Ruqyah
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Konsultasikan kondisi Anda dengan terapis kami dan dapatkan solusi sesuai syariat
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" variant="secondary" className="bg-white text-emerald-600 hover:bg-gray-100" asChild>
              <Link href="/#kontak">
                <Calendar className="mr-2 h-5 w-5" />
                Daftar Ruqyah
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10" asChild>
              <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer">
                <Phone className="mr-2 h-5 w-5" />
                Konsultasi Dulu
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
