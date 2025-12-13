"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Sparkles, Loader2 } from "lucide-react"
import type { WeatherData, ForecastData } from "@/lib/weather-api"

interface AIInsightsProps {
  weather: WeatherData
  forecast: ForecastData
  isCelsius: boolean
}

export function AIInsights({ weather, forecast, isCelsius }: AIInsightsProps) {
  const [insights, setInsights] = useState<string>("")
  const [loading, setLoading] = useState(false)

  const generateInsights = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/ai-insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ weather, forecast, isCelsius }),
      })

      const data = await response.json()
      setInsights(data.insights)
    } catch (error) {
      console.error("Error generating insights:", error)
      setInsights("Unable to generate insights at this time.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.6 }}
      className="glass rounded-3xl p-6 md:p-8 mb-8"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-2xl font-bold">AI Weather Insights</h2>
        </div>
        <button
          onClick={generateInsights}
          disabled={loading}
          className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin inline mr-2" />
              Generating...
            </>
          ) : (
            "Generate Insights"
          )}
        </button>
      </div>

      {insights && (
        <div className="mt-4 p-4 rounded-xl bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30">
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{insights}</p>
        </div>
      )}
    </motion.div>
  )
}
