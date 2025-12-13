"use client"

import { motion } from "framer-motion"
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, Legend } from "recharts"
import type { ForecastData } from "@/lib/weather-api"
import { getDayName } from "@/lib/temperature-utils"

interface DailyComparisonProps {
  forecast: ForecastData
  isCelsius: boolean
}

export function DailyComparison({ forecast, isCelsius }: DailyComparisonProps) {
  const dailyData: Record<string, { min: number; max: number; day: string }> = {}

  forecast.list.forEach((item) => {
    const date = new Date(item.dt * 1000).toDateString()
    if (!dailyData[date]) {
      dailyData[date] = {
        min: item.main.temp_min,
        max: item.main.temp_max,
        day: getDayName(item.dt),
      }
    } else {
      dailyData[date].min = Math.min(dailyData[date].min, item.main.temp_min)
      dailyData[date].max = Math.max(dailyData[date].max, item.main.temp_max)
    }
  })

  const chartData = Object.values(dailyData)
    .slice(0, 5)
    .map((item) => ({
      day: item.day,
      High: Math.round(item.max),
      Low: Math.round(item.min),
    }))

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.6 }}
      className="glass rounded-3xl p-6 md:p-8 shadow-lg bg-card border border-border"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2 text-card-foreground">5-Day Temperature Range</h2>
        <p className="text-muted-foreground">Daily high and low temperatures</p>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 20, right: 20, left: 0, bottom: 20 }}>
            <defs>
              <linearGradient id="highLineGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f97316" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#fb923c" stopOpacity={0.3} />
              </linearGradient>
              <linearGradient id="lowLineGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#60a5fa" stopOpacity={0.3} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
            <XAxis
              dataKey="day"
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}°`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--popover))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "12px",
                padding: "12px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                color: "hsl(var(--popover-foreground))",
              }}
              labelStyle={{ color: "hsl(var(--foreground))", fontWeight: 600 }}
              formatter={(value: number) => [`${value}°${isCelsius ? "C" : "F"}`, ""]}
            />
            <Legend
              wrapperStyle={{ paddingTop: "20px" }}
              iconType="circle"
              formatter={(value) => <span className="text-muted-foreground">{value}</span>}
            />
            <Line
              type="monotone"
              dataKey="High"
              stroke="#f97316"
              strokeWidth={3}
              dot={{ fill: "#f97316", r: 4 }}
              activeDot={{ r: 6 }}
              fill="url(#highLineGradient)"
              fillOpacity={0.2}
            />
            <Line
              type="monotone"
              dataKey="Low"
              stroke="#3b82f6"
              strokeWidth={3}
              dot={{ fill: "#3b82f6", r: 4 }}
              activeDot={{ r: 6 }}
              fill="url(#lowLineGradient)"
              fillOpacity={0.2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}
