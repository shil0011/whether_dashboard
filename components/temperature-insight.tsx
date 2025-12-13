"use client"

import { motion } from "framer-motion"
import { TrendingUp, TrendingDown, AlertTriangle, Info } from "lucide-react"

interface TemperatureInsightProps {
  insight: string
  trend: "rising" | "falling" | "stable"
}

export function TemperatureInsight({ insight, trend }: TemperatureInsightProps) {
  const getIcon = () => {
    if (insight.includes("alert") || insight.includes("wave")) {
      return <AlertTriangle className="w-5 h-5" />
    }
    if (trend === "rising") return <TrendingUp className="w-5 h-5" />
    if (trend === "falling") return <TrendingDown className="w-5 h-5" />
    return <Info className="w-5 h-5" />
  }

  const getColorClass = () => {
    if (insight.includes("Heatwave"))
      return "bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-950/50 dark:to-red-950/50 border-orange-500/50 dark:border-orange-500/50 text-orange-800 dark:text-orange-300"
    if (insight.includes("Cold"))
      return "bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950/50 dark:to-cyan-950/50 border-blue-500/50 dark:border-blue-500/50 text-blue-800 dark:text-blue-300"
    if (trend === "rising")
      return "bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/50 dark:to-orange-950/50 border-amber-500/50 dark:border-amber-500/50 text-amber-800 dark:text-amber-300"
    if (trend === "falling")
      return "bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-950/50 dark:to-blue-950/50 border-cyan-500/50 dark:border-cyan-500/50 text-cyan-800 dark:text-cyan-300"
    return "bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-950/50 dark:to-purple-950/50 border-indigo-500/50 dark:border-indigo-500/50 text-indigo-800 dark:text-indigo-300"
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className={`rounded-2xl p-4 border-2 shadow-md ${getColorClass()} flex items-center gap-3`}
    >
      {getIcon()}
      <p className="font-semibold">{insight}</p>
    </motion.div>
  )
}
