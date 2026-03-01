"use client"

import { motion } from "framer-motion"

// Ilustrasi Bekam/Hijamah
export function BekamIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background circle */}
      <circle cx="100" cy="100" r="90" fill="#FFF5F2" />

      {/* Cup shape */}
      <motion.path
        d="M70 80 C70 60, 130 60, 130 80 L125 130 C125 140, 75 140, 75 130 Z"
        fill="#E25A30"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      />

      {/* Cup highlight */}
      <motion.path
        d="M80 75 C80 65, 95 65, 95 75"
        stroke="#F8A088"
        strokeWidth="3"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      />

      {/* Suction lines */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <path d="M90 50 L90 40" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" />
        <path d="M100 48 L100 35" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" />
        <path d="M110 50 L110 40" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" />
      </motion.g>

      {/* Decorative leaves */}
      <motion.path
        d="M40 150 Q50 130, 60 150 Q50 145, 40 150"
        fill="#22C55E"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.6 }}
      />
      <motion.path
        d="M140 150 Q150 130, 160 150 Q150 145, 140 150"
        fill="#22C55E"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.7 }}
      />
    </svg>
  )
}

// Ilustrasi Pijat Tradisional
export function PijatIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="90" fill="#FFF5F2" />

      {/* Hands */}
      <motion.g
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Left hand */}
        <path
          d="M60 90 Q55 85, 55 95 L55 120 Q55 130, 65 130 L80 130 Q90 130, 90 120 L90 100 Q90 90, 80 90 Z"
          fill="#F8A088"
          stroke="#E25A30"
          strokeWidth="2"
        />
        {/* Fingers */}
        <path d="M60 90 L58 75" stroke="#F8A088" strokeWidth="6" strokeLinecap="round" />
        <path d="M68 88 L66 70" stroke="#F8A088" strokeWidth="6" strokeLinecap="round" />
        <path d="M76 88 L76 72" stroke="#F8A088" strokeWidth="6" strokeLinecap="round" />
        <path d="M84 90 L86 76" stroke="#F8A088" strokeWidth="6" strokeLinecap="round" />
      </motion.g>

      <motion.g
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {/* Right hand */}
        <path
          d="M140 90 Q145 85, 145 95 L145 120 Q145 130, 135 130 L120 130 Q110 130, 110 120 L110 100 Q110 90, 120 90 Z"
          fill="#F8A088"
          stroke="#E25A30"
          strokeWidth="2"
        />
        <path d="M140 90 L142 75" stroke="#F8A088" strokeWidth="6" strokeLinecap="round" />
        <path d="M132 88 L134 70" stroke="#F8A088" strokeWidth="6" strokeLinecap="round" />
        <path d="M124 88 L124 72" stroke="#F8A088" strokeWidth="6" strokeLinecap="round" />
        <path d="M116 90 L114 76" stroke="#F8A088" strokeWidth="6" strokeLinecap="round" />
      </motion.g>

      {/* Energy waves */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <circle cx="100" cy="110" r="15" stroke="#22C55E" strokeWidth="2" fill="none" opacity="0.5" />
        <circle cx="100" cy="110" r="25" stroke="#22C55E" strokeWidth="1.5" fill="none" opacity="0.3" />
        <circle cx="100" cy="110" r="35" stroke="#22C55E" strokeWidth="1" fill="none" opacity="0.2" />
      </motion.g>
    </svg>
  )
}

// Ilustrasi Herbal
export function HerbalIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="90" fill="#F0FDF4" />

      {/* Mortar */}
      <motion.path
        d="M60 100 L65 150 Q65 160, 100 160 Q135 160, 135 150 L140 100 Q140 90, 100 90 Q60 90, 60 100"
        fill="#8B5A2B"
        stroke="#6B4423"
        strokeWidth="2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      />

      {/* Pestle */}
      <motion.g
        initial={{ rotate: -20 }}
        animate={{ rotate: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{ transformOrigin: "100px 100px" }}
      >
        <path
          d="M100 70 L100 110"
          stroke="#6B4423"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <circle cx="100" cy="60" r="10" fill="#8B5A2B" />
      </motion.g>

      {/* Leaves around mortar */}
      <motion.path
        d="M40 130 Q60 100, 55 130 Q50 125, 40 130"
        fill="#22C55E"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.3 }}
      />
      <motion.path
        d="M150 120 Q165 95, 160 125 Q155 120, 150 120"
        fill="#22C55E"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.4 }}
      />
      <motion.path
        d="M145 140 Q160 120, 155 145 Q150 140, 145 140"
        fill="#16A34A"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5 }}
      />

      {/* Herbs in mortar */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
        <ellipse cx="100" cy="100" rx="25" ry="8" fill="#22C55E" />
        <circle cx="90" cy="98" r="4" fill="#16A34A" />
        <circle cx="105" cy="100" r="3" fill="#16A34A" />
        <circle cx="115" cy="98" r="4" fill="#16A34A" />
      </motion.g>
    </svg>
  )
}

// Ilustrasi Ruqyah
export function RuqyahIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="90" fill="#FDF4FF" />

      {/* Quran book */}
      <motion.g
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <rect x="55" y="70" width="90" height="70" rx="5" fill="#22C55E" />
        <rect x="60" y="75" width="80" height="60" rx="3" fill="#F0FDF4" />
        {/* Book spine */}
        <rect x="98" y="70" width="4" height="70" fill="#16A34A" />

        {/* Arabic-style decorative lines */}
        <path d="M70 90 Q80 85, 90 90" stroke="#22C55E" strokeWidth="1.5" fill="none" />
        <path d="M70 100 Q80 95, 90 100" stroke="#22C55E" strokeWidth="1.5" fill="none" />
        <path d="M70 110 Q80 105, 90 110" stroke="#22C55E" strokeWidth="1.5" fill="none" />

        <path d="M110 90 Q120 85, 130 90" stroke="#22C55E" strokeWidth="1.5" fill="none" />
        <path d="M110 100 Q120 95, 130 100" stroke="#22C55E" strokeWidth="1.5" fill="none" />
        <path d="M110 110 Q120 105, 130 110" stroke="#22C55E" strokeWidth="1.5" fill="none" />
      </motion.g>

      {/* Light/blessing rays */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <path d="M100 50 L100 30" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
        <path d="M130 60 L145 45" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
        <path d="M70 60 L55 45" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
        <path d="M145 90 L160 85" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
        <path d="M55 90 L40 85" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
      </motion.g>

      {/* Star decorations */}
      <motion.g
        initial={{ scale: 0 }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
      >
        <polygon points="100,25 102,32 110,32 104,37 106,45 100,40 94,45 96,37 90,32 98,32" fill="#F59E0B" />
      </motion.g>
    </svg>
  )
}

// Hero illustration - Klinik scene
export function HeroIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 300" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="400" height="300" fill="#FFF5F2" rx="20" />

      {/* Treatment bed */}
      <motion.g
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <rect x="80" y="180" width="200" height="20" rx="5" fill="#8B5A2B" />
        <rect x="90" y="120" width="180" height="60" rx="10" fill="#F8A088" />
        <ellipse cx="270" cy="140" rx="15" ry="20" fill="#E25A30" />

        {/* Pillow */}
        <ellipse cx="120" cy="140" rx="25" ry="15" fill="#FECACA" />
      </motion.g>

      {/* Terapis */}
      <motion.g
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        {/* Body */}
        <rect x="290" y="100" width="50" height="80" rx="10" fill="#22C55E" />
        {/* Head */}
        <circle cx="315" cy="75" r="25" fill="#F8A088" />
        {/* Hijab */}
        <path d="M290 75 Q290 50, 315 45 Q340 50, 340 75 Q340 90, 315 95 Q290 90, 290 75" fill="#16A34A" />
        {/* Arms */}
        <rect x="270" y="120" width="30" height="10" rx="5" fill="#F8A088" />
      </motion.g>

      {/* Bekam cups on patient */}
      <motion.g
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.6 }}
      >
        <ellipse cx="180" cy="135" rx="12" ry="8" fill="#E25A30" />
        <rect x="172" y="125" width="16" height="10" rx="3" fill="#E25A30" />

        <ellipse cx="210" cy="135" rx="12" ry="8" fill="#E25A30" />
        <rect x="202" y="125" width="16" height="10" rx="3" fill="#E25A30" />

        <ellipse cx="240" cy="135" rx="12" ry="8" fill="#E25A30" />
        <rect x="232" y="125" width="16" height="10" rx="3" fill="#E25A30" />
      </motion.g>

      {/* Table with herbs */}
      <motion.g
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <rect x="20" y="160" width="40" height="40" rx="5" fill="#8B5A2B" />
        <rect x="25" y="140" width="10" height="20" rx="3" fill="#22C55E" />
        <rect x="38" y="145" width="8" height="15" rx="3" fill="#16A34A" />
        <circle cx="50" cy="150" r="6" fill="#F59E0B" />
      </motion.g>

      {/* Decorative plants */}
      <motion.path
        d="M360 220 Q370 180, 380 220 Q370 210, 360 220"
        fill="#22C55E"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.7 }}
      />
      <motion.path
        d="M370 230 Q385 195, 390 230 Q380 220, 370 230"
        fill="#16A34A"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.8 }}
      />

      {/* Window */}
      <motion.rect
        x="30" y="30" width="60" height="80" rx="5"
        fill="#87CEEB"
        stroke="#8B5A2B"
        strokeWidth="4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      />
      <line x1="60" y1="30" x2="60" y2="110" stroke="#8B5A2B" strokeWidth="4" />
      <line x1="30" y1="70" x2="90" y2="70" stroke="#8B5A2B" strokeWidth="4" />

      {/* Healing particles */}
      <motion.g
        animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <circle cx="180" cy="110" r="3" fill="#F59E0B" />
        <circle cx="200" cy="105" r="2" fill="#F59E0B" />
        <circle cx="220" cy="108" r="3" fill="#F59E0B" />
        <circle cx="240" cy="103" r="2" fill="#F59E0B" />
      </motion.g>
    </svg>
  )
}

// Process step illustration
export function ProcessIllustration({ step }: { step: 1 | 2 | 3 | 4 }) {
  const illustrations = {
    1: ( // Konsultasi
      <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
        <circle cx="60" cy="60" r="55" fill="#FFF5F2" />
        <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.5 }}>
          {/* Two people talking */}
          <circle cx="40" cy="50" r="15" fill="#F8A088" />
          <rect x="25" y="65" width="30" height="35" rx="8" fill="#E25A30" />

          <circle cx="80" cy="50" r="15" fill="#F8A088" />
          <rect x="65" y="65" width="30" height="35" rx="8" fill="#22C55E" />

          {/* Speech bubble */}
          <path d="M50 35 L55 25 Q60 20, 70 25 L75 35" stroke="#22C55E" strokeWidth="2" fill="none" />
        </motion.g>
      </svg>
    ),
    2: ( // Diagnosa
      <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
        <circle cx="60" cy="60" r="55" fill="#F0FDF4" />
        <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.5 }}>
          {/* Clipboard */}
          <rect x="35" y="25" width="50" height="70" rx="5" fill="#8B5A2B" />
          <rect x="40" y="30" width="40" height="55" rx="3" fill="white" />
          <rect x="50" y="20" width="20" height="15" rx="3" fill="#6B4423" />

          {/* Checklist */}
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <rect x="45" y="40" width="8" height="8" rx="2" fill="#22C55E" />
            <line x1="55" y1="44" x2="75" y2="44" stroke="#E5E7EB" strokeWidth="3" />

            <rect x="45" y="55" width="8" height="8" rx="2" fill="#22C55E" />
            <line x1="55" y1="59" x2="75" y2="59" stroke="#E5E7EB" strokeWidth="3" />

            <rect x="45" y="70" width="8" height="8" rx="2" fill="#E25A30" />
            <line x1="55" y1="74" x2="70" y2="74" stroke="#E5E7EB" strokeWidth="3" />
          </motion.g>
        </motion.g>
      </svg>
    ),
    3: ( // Terapi
      <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
        <circle cx="60" cy="60" r="55" fill="#FFF5F2" />
        <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.5 }}>
          {/* Bekam cup */}
          <path d="M40 50 C40 35, 80 35, 80 50 L75 85 C75 95, 45 95, 45 85 Z" fill="#E25A30" />
          <ellipse cx="60" cy="50" rx="20" ry="8" fill="#F8A088" />

          {/* Healing effect */}
          <motion.g animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity }}>
            <circle cx="60" cy="65" r="10" stroke="#22C55E" strokeWidth="2" fill="none" />
            <circle cx="60" cy="65" r="18" stroke="#22C55E" strokeWidth="1" fill="none" opacity="0.5" />
          </motion.g>
        </motion.g>
      </svg>
    ),
    4: ( // Sehat
      <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
        <circle cx="60" cy="60" r="55" fill="#F0FDF4" />
        <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.5 }}>
          {/* Happy person */}
          <circle cx="60" cy="45" r="20" fill="#F8A088" />
          <rect x="40" y="65" width="40" height="35" rx="10" fill="#22C55E" />

          {/* Happy face */}
          <circle cx="52" cy="42" r="3" fill="#333" />
          <circle cx="68" cy="42" r="3" fill="#333" />
          <path d="M50 52 Q60 60, 70 52" stroke="#333" strokeWidth="2" fill="none" />

          {/* Sparkles */}
          <motion.g animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <polygon points="85,30 87,35 92,35 88,39 90,44 85,40 80,44 82,39 78,35 83,35" fill="#F59E0B" />
            <polygon points="30,50 32,53 36,53 33,56 34,60 30,57 26,60 27,56 24,53 28,53" fill="#F59E0B" />
          </motion.g>
        </motion.g>
      </svg>
    ),
  }

  return illustrations[step]
}

// Gallery placeholder card
export function GalleryCard({
  title,
  category,
  index
}: {
  title: string
  category: string
  index: number
}) {
  const colors = [
    "from-coral-400 to-coral-600",
    "from-orange-400 to-red-500",
    "from-forest-400 to-forest-600",
    "from-amber-400 to-orange-500",
  ]

  return (
    <motion.div
      className="relative group overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.03 }}
    >
      {/* Gradient background as placeholder */}
      <div className={`absolute inset-0 bg-gradient-to-br ${colors[index % colors.length]}`} />

      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-20">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <pattern id={`pattern-${index}`} patternUnits="userSpaceOnUse" width="20" height="20">
            <circle cx="10" cy="10" r="2" fill="white" />
          </pattern>
          <rect width="100" height="100" fill={`url(#pattern-${index})`} />
        </svg>
      </div>

      {/* Content overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

      {/* Text */}
      <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
        <span className="text-xs font-medium uppercase tracking-wider opacity-80">{category}</span>
        <h3 className="text-lg font-semibold mt-1">{title}</h3>
      </div>

      {/* Hover effect */}
      <div className="absolute inset-0 bg-coral-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.div>
  )
}
