"use client"

import { motion } from "framer-motion"
import { getDayName } from "@/lib/temperature-utils"

interface ForecastCardProps {
  date: number
  icon: string
  description: string
  tempMin: number
  tempMax: number
  isCelsius: boolean
  isToday?: boolean
  index: number
}

export function ForecastCard({
  date,
  icon,
  description,
  tempMin,
  tempMax,
  isCelsius,
  isToday,
  index,
}: ForecastCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`min-w-[140px] glass bg-card rounded-2xl p-5 hover:shadow-xl transition-all shadow-md ${
        isToday ? "ring-2 ring-blue-500 dark:ring-blue-400 bg-blue-50/80 dark:bg-blue-950/50" : ""
      }`}
    >
      <p className={`font-semibold mb-3 ${isToday ? "text-blue-600 dark:text-blue-400" : "text-card-foreground"}`}>
        {isToday ? "Today" : getDayName(date)}
      </p>
      <img src={`https://openweathermap.org/img/wn/${icon}@2x.png`} alt={description} className="w-16 h-16 mx-auto" />
      <p className="text-sm text-muted-foreground capitalize text-center mb-3 font-medium">{description}</p>
      <div className="flex justify-between items-center">
        <span className="text-lg font-bold text-orange-600 dark:text-orange-400">{Math.round(tempMax)}°</span>
        <span className="text-blue-600 dark:text-blue-400 font-bold">{Math.round(tempMin)}°</span>
      </div>
    </motion.div>
  )
}
