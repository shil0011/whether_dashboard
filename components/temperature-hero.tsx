"use client"

import { motion } from "framer-motion"
import { getTemperatureGradient, getTemperatureColor, formatTime, formatDate } from "@/lib/temperature-utils"
import type { WeatherData } from "@/lib/weather-api"
import { MapPin } from "lucide-react"

interface TemperatureHeroProps {
  weather: WeatherData
  isCelsius: boolean
}

export function TemperatureHero({ weather, isCelsius }: TemperatureHeroProps) {
  const temp = Math.round(weather.temp)
  const feelsLike = Math.round(weather.feels_like)
  const gradient = getTemperatureGradient(temp, isCelsius)
  const tempColor = getTemperatureColor(temp, isCelsius)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`relative overflow-hidden rounded-3xl p-8 md:p-12 shadow-xl bg-gradient-to-br ${gradient} border border-white/20`}
      style={{
        boxShadow: "0 20px 60px -10px rgba(0, 0, 0, 0.3)",
      }}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        ></div>
      </div>

      <div className="absolute inset-0 bg-black/10"></div>

      <div className="relative z-10">
        {/* Location */}
        <div className="flex items-center gap-2 mb-6">
          <MapPin className="w-5 h-5 text-white drop-shadow-lg" />
          <span className="text-lg font-medium text-white drop-shadow-lg">
            {weather.name}, {weather.sys.country}
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          {/* Temperature */}
          <div>
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="flex items-start gap-2 mb-4"
            >
              <span className="text-8xl md:text-9xl font-bold text-white drop-shadow-2xl">{temp}</span>
              <span className="text-4xl md:text-5xl font-light text-white drop-shadow-lg mt-4">
                °{isCelsius ? "C" : "F"}
              </span>
            </motion.div>

            <div className="space-y-2">
              <p className="text-xl text-white font-medium capitalize drop-shadow-lg">
                {weather.weather[0].description}
              </p>
              <p className="text-white/90 drop-shadow-md">
                Feels like {feelsLike}°{isCelsius ? "C" : "F"}
              </p>
            </div>
          </div>

          {/* Weather icon and details */}
          <div className="flex flex-col items-end gap-4">
            <motion.img
              initial={{ rotate: -20, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
              alt={weather.weather[0].description}
              className="w-32 h-32 drop-shadow-2xl"
            />
            <div className="text-right">
              <p className="text-white font-medium drop-shadow-lg">{formatDate(weather.dt)}</p>
              <p className="text-white/90 drop-shadow-md">{formatTime(weather.dt)}</p>
            </div>
          </div>
        </div>

        {/* Min/Max */}
        <div className="flex gap-6 mt-8 pt-6 border-t border-white/30">
          <div>
            <p className="text-white/90 text-sm mb-1 drop-shadow-md">High</p>
            <p className="text-2xl font-semibold text-white drop-shadow-lg">{Math.round(weather.temp_max)}°</p>
          </div>
          <div>
            <p className="text-white/90 text-sm mb-1 drop-shadow-md">Low</p>
            <p className="text-2xl font-semibold text-white drop-shadow-lg">{Math.round(weather.temp_min)}°</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
