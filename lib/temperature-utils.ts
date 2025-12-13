// Temperature utility functions

export function getTemperatureGradient(temp: number, isCelsius = true): string {
  const celsius = isCelsius ? temp : ((temp - 32) * 5) / 9

  if (celsius <= 0) return "from-blue-600 via-blue-500 to-cyan-500"
  if (celsius <= 10) return "from-blue-500 via-cyan-500 to-sky-400"
  if (celsius <= 20) return "from-sky-400 via-blue-400 to-indigo-400"
  if (celsius <= 25) return "from-orange-400 via-amber-400 to-yellow-400"
  if (celsius <= 30) return "from-orange-500 via-orange-400 to-amber-500"
  return "from-red-500 via-orange-500 to-amber-500"
}

export function getTemperatureColor(temp: number, isCelsius = true): string {
  const celsius = isCelsius ? temp : ((temp - 32) * 5) / 9

  if (celsius <= 0) return "text-blue-400"
  if (celsius <= 10) return "text-cyan-400"
  if (celsius <= 20) return "text-sky-400"
  if (celsius <= 25) return "text-amber-400"
  if (celsius <= 30) return "text-orange-400"
  return "text-red-400"
}

export function getTemperatureTrend(temps: number[]): string {
  if (temps.length < 2) return "stable"
  const diff = temps[temps.length - 1] - temps[0]
  if (diff > 3) return "rising"
  if (diff < -3) return "falling"
  return "stable"
}

export function getTemperatureInsight(current: number, forecast: number[], isCelsius = true): string {
  const trend = getTemperatureTrend([current, ...forecast])
  const maxTemp = Math.max(...forecast)
  const minTemp = Math.min(...forecast)
  const diff = maxTemp - current

  if (trend === "rising" && diff > 5) {
    return `Temperature expected to rise by ${Math.round(diff)}° today`
  } else if (trend === "falling" && current - minTemp > 5) {
    return `Temperature expected to drop by ${Math.round(current - minTemp)}° today`
  } else if (maxTemp > 35 && isCelsius) {
    return "Heatwave alert: Stay hydrated and avoid direct sun"
  } else if (minTemp < 0 && isCelsius) {
    return "Cold wave alert: Bundle up and stay warm"
  }
  return "Stable temperature conditions expected"
}

export function getWeatherIcon(condition: string, iconCode: string): string {
  // Returns the icon code for weather conditions
  return `https://openweathermap.org/img/wn/${iconCode}@4x.png`
}

export function formatTime(timestamp: number): string {
  return new Date(timestamp * 1000).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
}

export function formatDate(timestamp: number): string {
  return new Date(timestamp * 1000).toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  })
}

export function getDayName(timestamp: number): string {
  return new Date(timestamp * 1000).toLocaleDateString("en-US", { weekday: "short" })
}
