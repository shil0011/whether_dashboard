"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Search, MapPin, Sun, Moon, Thermometer, Droplets, Wind, Gauge, Eye, Sunrise } from "lucide-react"
import {
  type WeatherData,
  type ForecastData,
  getCurrentWeather,
  getForecast,
  getWeatherByCoords,
  getForecastByCoords,
} from "@/lib/weather-api"
import { getTemperatureTrend, getTemperatureInsight, formatTime } from "@/lib/temperature-utils"
import { WeatherSkeleton } from "@/components/weather-skeleton"
import { ErrorState } from "@/components/error-state"
import { TemperatureHero } from "@/components/temperature-hero"
import { WeatherInfoCard } from "@/components/weather-info-card"
import { TemperatureInsight } from "@/components/temperature-insight"
import { TemperatureChart } from "@/components/temperature-chart"
import { DailyComparison } from "@/components/daily-comparison"
import { ForecastCard } from "@/components/forecast-card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { AIInsights } from "@/components/ai-insights"
import { AIChatbot } from "@/components/ai-chatbot"

export default function Home() {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [forecast, setForecast] = useState<ForecastData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [city, setCity] = useState("")
  const [isCelsius, setIsCelsius] = useState(true)
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme")
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    const shouldBeDark = savedTheme === "dark" || (!savedTheme && prefersDark)

    setIsDark(shouldBeDark)
    if (shouldBeDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [])

  useEffect(() => {
    console.log("[v0] Component mounted, checking geolocation...")

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          console.log("[v0] Got geolocation:", position.coords.latitude, position.coords.longitude)
          try {
            const units = isCelsius ? "metric" : "imperial"
            const [weatherData, forecastData] = await Promise.all([
              getWeatherByCoords(position.coords.latitude, position.coords.longitude, units),
              getForecastByCoords(position.coords.latitude, position.coords.longitude, units),
            ])
            console.log("[v0] Successfully loaded weather data:", weatherData)
            setWeather(weatherData)
            setForecast(forecastData)
            setLoading(false)
          } catch (err) {
            console.error("[v0] Error fetching weather by coords:", err)
            setError("Unable to fetch weather data. Please try searching for a city.")
            setLoading(false)
          }
        },
        (err) => {
          console.log("[v0] Geolocation denied or failed, loading default city:", err)
          loadWeather("London")
        },
      )
    } else {
      console.log("[v0] Geolocation not available, loading default city")
      loadWeather("London")
    }
  }, [])

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }
  }, [isDark])

  const loadWeather = async (cityName: string) => {
    console.log("[v0] Loading weather for city:", cityName)
    setLoading(true)
    setError(null)
    try {
      const units = isCelsius ? "metric" : "imperial"
      const [weatherData, forecastData] = await Promise.all([
        getCurrentWeather(cityName, units),
        getForecast(cityName, units),
      ])
      console.log("[v0] Successfully loaded weather for:", cityName)
      setWeather(weatherData)
      setForecast(forecastData)
    } catch (err) {
      console.error("[v0] Error loading weather:", err)
      setError(`Unable to find weather data for "${cityName}". Please try another city.`)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (city.trim()) {
      loadWeather(city.trim())
    }
  }

  const handleCurrentLocation = () => {
    console.log("[v0] Current location button clicked")
    if (navigator.geolocation) {
      setLoading(true)
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          console.log("[v0] Got current position:", position.coords.latitude, position.coords.longitude)
          try {
            const units = isCelsius ? "metric" : "imperial"
            const [weatherData, forecastData] = await Promise.all([
              getWeatherByCoords(position.coords.latitude, position.coords.longitude, units),
              getForecastByCoords(position.coords.latitude, position.coords.longitude, units),
            ])
            console.log("[v0] Successfully updated location weather")
            setWeather(weatherData)
            setForecast(forecastData)
            setError(null)
          } catch (err) {
            console.error("[v0] Error fetching current location weather:", err)
            setError("Unable to fetch weather for your location.")
          } finally {
            setLoading(false)
          }
        },
        (err) => {
          console.error("[v0] Geolocation error:", err)
          setError("Unable to access your location.")
          setLoading(false)
        },
      )
    }
  }

  if (loading) return <WeatherSkeleton />
  if (error && !weather) return <ErrorState message={error} onRetry={() => loadWeather("London")} />

  const forecastTemps = forecast ? forecast.list.slice(0, 8).map((item) => item.main.temp) : []
  const trend = getTemperatureTrend([weather?.temp || 0, ...forecastTemps])
  const insight = weather ? getTemperatureInsight(weather.temp, forecastTemps, isCelsius) : ""

  const dailyForecasts: Record<string, any> = {}
  forecast?.list.forEach((item) => {
    const date = new Date(item.dt * 1000).toDateString()
    if (!dailyForecasts[date]) {
      dailyForecasts[date] = {
        dt: item.dt,
        temp_min: item.main.temp_min,
        temp_max: item.main.temp_max,
        icon: item.weather[0].icon,
        description: item.weather[0].description,
      }
    } else {
      dailyForecasts[date].temp_min = Math.min(dailyForecasts[date].temp_min, item.main.temp_min)
      dailyForecasts[date].temp_max = Math.max(dailyForecasts[date].temp_max, item.main.temp_max)
    }
  })

  const weeklyForecast = Object.values(dailyForecasts).slice(0, 7)

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-200 via-blue-100 to-indigo-200 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-colors duration-500">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
              <Thermometer className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">WeatherPro</h1>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setIsCelsius(!isCelsius)}
              className="rounded-xl glass hover:bg-primary/10"
            >
              <span className="text-sm font-semibold">°{isCelsius ? "C" : "F"}</span>
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setIsDark(!isDark)}
              className="rounded-xl glass hover:bg-primary/10"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="mb-8">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search for a city..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="pl-12 h-14 rounded-2xl text-lg glass border-2 shadow-md"
              />
            </div>
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={handleCurrentLocation}
              className="h-14 w-14 rounded-2xl glass border-2 hover:bg-primary/10 shadow-md bg-transparent"
            >
              <MapPin className="w-5 h-5" />
            </Button>
          </div>
        </form>

        {weather && (
          <>
            {/* Temperature Hero */}
            <div className="mb-8">
              <TemperatureHero weather={weather} isCelsius={isCelsius} />
            </div>

            {/* AI Insights */}
            {forecast && <AIInsights weather={weather} forecast={forecast} isCelsius={isCelsius} />}

            {/* Temperature Insight */}
            {insight && (
              <div className="mb-8">
                <TemperatureInsight insight={insight} trend={trend as "rising" | "falling" | "stable"} />
              </div>
            )}

            {/* Weather Info Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
              <WeatherInfoCard
                icon={Thermometer}
                label="Feels Like"
                value={Math.round(weather.feels_like).toString()}
                unit={`°${isCelsius ? "C" : "F"}`}
                index={0}
              />
              <WeatherInfoCard
                icon={Droplets}
                label="Humidity"
                value={weather.humidity.toString()}
                unit="%"
                index={1}
              />
              <WeatherInfoCard
                icon={Wind}
                label="Wind Speed"
                value={Math.round(weather.wind_speed).toString()}
                unit={isCelsius ? "m/s" : "mph"}
                index={2}
              />
              <WeatherInfoCard icon={Gauge} label="Pressure" value={weather.pressure.toString()} unit="hPa" index={3} />
              <WeatherInfoCard
                icon={Eye}
                label="Visibility"
                value={(weather.visibility / 1000).toFixed(1)}
                unit="km"
                index={4}
              />
              <WeatherInfoCard icon={Sunrise} label="Sunrise" value={formatTime(weather.sys.sunrise)} index={5} />
            </div>

            {/* Temperature Charts */}
            {forecast && (
              <>
                <div className="grid lg:grid-cols-2 gap-6 mb-8">
                  <TemperatureChart forecast={forecast} isCelsius={isCelsius} />
                  <DailyComparison forecast={forecast} isCelsius={isCelsius} />
                </div>

                {/* Weekly Forecast */}
                <div className="mb-8">
                  <h2 className="text-2xl font-bold mb-6">7-Day Forecast</h2>
                  <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                    {weeklyForecast.map((day: any, index: number) => (
                      <ForecastCard
                        key={day.dt}
                        date={day.dt}
                        icon={day.icon}
                        description={day.description}
                        tempMin={day.temp_min}
                        tempMax={day.temp_max}
                        isCelsius={isCelsius}
                        isToday={index === 0}
                        index={index}
                      />
                    ))}
                  </div>
                </div>
              </>
            )}
          </>
        )}
      </div>

      {/* AI Chatbot */}
      <AIChatbot />
    </div>
  )
}
