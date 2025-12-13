"use client"

import { motion } from "framer-motion"
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts"
import type { ForecastData } from "@/lib/weather-api"
import { formatTime } from "@/lib/temperature-utils"

interface TemperatureChartProps {
  forecast: ForecastData
  isCelsius: boolean
}

export function TemperatureChart({ forecast, isCelsius }: TemperatureChartProps) {
  const hourlyData = forecast.list.slice(0, 8).map((item) => ({
    time: formatTime(item.dt),
    temp: Math.round(item.main.temp),
    feels_like: Math.round(item.main.temp),
  }))

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.6 }}
      className="glass bg-card rounded-3xl p-6 md:p-8 shadow-lg"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2 text-card-foreground">24-Hour Temperature</h2>
        <p className="text-muted-foreground">Hourly temperature forecast</p>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={hourlyData} margin={{ top: 20, right: 20, left: -20, bottom: 20 }}>
            <defs>
              <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.4} />
                <stop offset="50%" stopColor="#6366f1" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
            <XAxis
              dataKey="time"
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
              itemStyle={{ color: "#3b82f6", fontWeight: 500 }}
              formatter={(value: number) => [`${value}°${isCelsius ? "C" : "F"}`, "Temperature"]}
            />
            <Line
              type="monotone"
              dataKey="temp"
              stroke="#3b82f6"
              strokeWidth={3}
              fill="url(#tempGradient)"
              dot={{
                fill: "#3b82f6",
                strokeWidth: 2,
                r: 5,
                stroke: "hsl(var(--background))",
              }}
              activeDot={{
                r: 7,
                fill: "#3b82f6",
                stroke: "hsl(var(--background))",
                strokeWidth: 3,
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}
