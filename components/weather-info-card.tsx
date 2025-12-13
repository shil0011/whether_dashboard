"use client"

import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"

interface WeatherInfoCardProps {
  icon: LucideIcon
  label: string
  value: string
  unit?: string
  index: number
}

export function WeatherInfoCard({ icon: Icon, label, value, unit, index }: WeatherInfoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="glass bg-card rounded-2xl p-6 hover:shadow-xl transition-all shadow-md"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md">
          <Icon className="w-5 h-5 text-white" />
        </div>
      </div>
      <p className="text-sm text-muted-foreground mb-2 font-medium">{label}</p>
      <div className="flex items-baseline gap-1">
        <span className="text-3xl font-bold text-card-foreground">{value}</span>
        {unit && <span className="text-lg text-muted-foreground font-medium">{unit}</span>}
      </div>
    </motion.div>
  )
}
