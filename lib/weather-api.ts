// OpenWeatherMap API service
const API_KEY = "70a566a21128361a4378fb4eb9bbe196" // Users should add their own key
const BASE_URL = "https://api.openweathermap.org/data/2.5"

export interface WeatherData {
  temp: number
  feels_like: number
  temp_min: number
  temp_max: number
  pressure: number
  humidity: number
  visibility: number
  wind_speed: number
  clouds: number
  weather: {
    main: string
    description: string
    icon: string
  }[]
  name: string
  dt: number
  sys: {
    sunrise: number
    sunset: number
    country: string
  }
}

export interface ForecastData {
  list: {
    dt: number
    main: {
      temp: number
      temp_min: number
      temp_max: number
      humidity: number
      pressure: number
    }
    weather: {
      main: string
      description: string
      icon: string
    }[]
    wind: {
      speed: number
    }
  }[]
  city: {
    name: string
    country: string
    sunrise: number
    sunset: number
  }
}

export async function getCurrentWeather(city: string, units: "metric" | "imperial" = "metric"): Promise<WeatherData> {
  const url = `${BASE_URL}/weather?q=${city}&units=${units}&appid=${API_KEY}`
  console.log("[v0] Fetching weather for city:", city, "URL:", url)

  const response = await fetch(url)
  console.log("[v0] Weather API response status:", response.status)

  if (!response.ok) {
    const errorText = await response.text()
    console.error("[v0] Weather API error:", errorText)
    throw new Error(`City not found: ${errorText}`)
  }

  const data = await response.json()
  console.log("[v0] Weather API raw response:", data)

  return {
    temp: data.main.temp,
    feels_like: data.main.feels_like,
    temp_min: data.main.temp_min,
    temp_max: data.main.temp_max,
    pressure: data.main.pressure,
    humidity: data.main.humidity,
    visibility: data.visibility,
    wind_speed: data.wind.speed,
    clouds: data.clouds.all,
    weather: data.weather,
    name: data.name,
    dt: data.dt,
    sys: data.sys,
  }
}

export async function getWeatherByCoords(
  lat: number,
  lon: number,
  units: "metric" | "imperial" = "metric",
): Promise<WeatherData> {
  const url = `${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=${units}&appid=${API_KEY}`
  console.log("[v0] Fetching weather for coords:", lat, lon, "URL:", url)

  const response = await fetch(url)
  console.log("[v0] Weather by coords API response status:", response.status)

  if (!response.ok) {
    const errorText = await response.text()
    console.error("[v0] Weather by coords API error:", errorText)
    throw new Error(`Weather data not available: ${errorText}`)
  }

  const data = await response.json()
  console.log("[v0] Weather by coords API raw response:", data)

  return {
    temp: data.main.temp,
    feels_like: data.main.feels_like,
    temp_min: data.main.temp_min,
    temp_max: data.main.temp_max,
    pressure: data.main.pressure,
    humidity: data.main.humidity,
    visibility: data.visibility,
    wind_speed: data.wind.speed,
    clouds: data.clouds.all,
    weather: data.weather,
    name: data.name,
    dt: data.dt,
    sys: data.sys,
  }
}

export async function getForecast(city: string, units: "metric" | "imperial" = "metric"): Promise<ForecastData> {
  const url = `${BASE_URL}/forecast?q=${city}&units=${units}&appid=${API_KEY}`
  console.log("[v0] Fetching forecast for city:", city)

  const response = await fetch(url)
  console.log("[v0] Forecast API response status:", response.status)

  if (!response.ok) {
    const errorText = await response.text()
    console.error("[v0] Forecast API error:", errorText)
    throw new Error(`Forecast not available: ${errorText}`)
  }

  const data = await response.json()
  console.log("[v0] Forecast API response items:", data.list?.length)
  return data
}

export async function getForecastByCoords(
  lat: number,
  lon: number,
  units: "metric" | "imperial" = "metric",
): Promise<ForecastData> {
  const url = `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=${units}&appid=${API_KEY}`
  console.log("[v0] Fetching forecast for coords:", lat, lon)

  const response = await fetch(url)
  console.log("[v0] Forecast by coords API response status:", response.status)

  if (!response.ok) {
    const errorText = await response.text()
    console.error("[v0] Forecast by coords API error:", errorText)
    throw new Error(`Forecast not available: ${errorText}`)
  }

  const data = await response.json()
  console.log("[v0] Forecast by coords API response items:", data.list?.length)
  return data
}
