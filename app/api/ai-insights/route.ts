import { GoogleGenerativeAI } from "@google/generative-ai"
import type { WeatherData, ForecastData } from "@/lib/weather-api"

export async function POST(req: Request) {
  try {
    const { weather, forecast, isCelsius }: { weather: WeatherData; forecast: ForecastData; isCelsius: boolean } =
      await req.json()

    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not configured")
    }

    const genAI = new GoogleGenerativeAI(apiKey)
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" })

    const unit = isCelsius ? "Celsius" : "Fahrenheit"
    const forecastSummary = forecast.list
      .slice(0, 8)
      .map((item) => `${new Date(item.dt * 1000).toLocaleTimeString()}: ${Math.round(item.main.temp)}°`)
      .join(", ")

    const prompt = `You are a weather expert. Analyze this weather data and provide insightful, actionable advice in 3-4 sentences.

Current Weather in ${weather.name}:
- Temperature: ${weather.temp}° ${unit}
- Feels Like: ${weather.feels_like}° ${unit}
- Condition: ${weather.weather[0].description}
- Humidity: ${weather.humidity}%
- Wind Speed: ${weather.wind_speed} ${isCelsius ? "m/s" : "mph"}
- Pressure: ${weather.pressure} hPa

Next 24 hours forecast: ${forecastSummary}

Provide insights about:
1. What to expect today
2. Clothing/activity recommendations
3. Any weather trends or warnings`

    const result = await model.generateContent(prompt)
    const text = result.response.text()

    return Response.json({ insights: text })
  } catch (error) {
    console.error("Error generating insights:", error)
    return Response.json({ insights: "Unable to generate insights at this time." }, { status: 500 })
  }
}
