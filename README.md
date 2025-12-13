# WeatherPro - AI-Powered Weather Dashboard

<div align="center">

A modern, production-ready weather application with temperature analytics, real-time data visualization, AI-powered insights, and beautiful UI.

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8)
![License](https://img.shields.io/badge/license-MIT-green)

[Features](#features) • [Demo](#demo) • [Installation](#installation) • [Usage](#usage) • [Tech Stack](#tech-stack)

</div>

---

## Features

### Core Weather Features
- **Real-time Weather Data** - Current weather conditions for any city worldwide
- **7-Day Forecast** - Detailed daily weather predictions with high/low temperatures
- **Hourly Forecast** - 24-hour temperature tracking with interactive charts
- **Geolocation Support** - Automatic weather detection for your current location
- **Global City Search** - Search and view weather for any city across the globe
- **Temperature Units** - Toggle between Celsius (°C) and Fahrenheit (°F)

### AI-Powered Intelligence
- **AI Weather Insights** - Personalized weather analysis and recommendations using Gemini 2.0 Flash
- **AI Chatbot Assistant** - Interactive weather chatbot for instant answers to weather-related questions
- **Smart Temperature Trends** - Automatic detection of rising, falling, or stable temperature patterns
- **Contextual Recommendations** - Clothing suggestions, activity recommendations based on weather

### Data Visualization
- **Temperature Hero Card** - Large, beautiful display with dynamic gradient backgrounds
- **24-Hour Temperature Chart** - Interactive line chart showing hourly temperature trends
- **5-Day Temperature Graph** - Line chart comparing daily high and low temperatures
- **Weather Info Cards** - Quick-glance cards for humidity, wind, pressure, visibility, and sunrise
- **Visual Weather Icons** - Animated weather condition icons

### UI/UX Features
- **Dark/Light Mode** - Seamless theme switching with system preference detection
- **Glassmorphism Design** - Modern glass-effect cards with backdrop blur
- **Smooth Animations** - Framer Motion powered transitions and micro-interactions
- **Responsive Design** - Optimized for mobile, tablet, and desktop screens
- **Temperature-Based Gradients** - Background colors change based on temperature (blue for cold, orange/red for hot)
- **Accessibility** - ARIA labels, keyboard navigation, and screen reader support

---

## Demo

### Light Mode
- Clean, bright interface with white cards on soft gradient backgrounds
- Excellent contrast for daytime viewing
- Temperature-driven color schemes

### Dark Mode
- Rich dark backgrounds with slate cards
- Easy on the eyes for night-time use
- Maintains temperature-based color accents

---

## Installation

### Prerequisites

Before you begin, ensure you have:
- Node.js 18+ installed
- npm or yarn package manager
- An OpenWeatherMap API key
- A Google Gemini API key (for AI features)

### Step 1: Clone or Download

Download the project files or clone from your repository.

### Step 2: Install Dependencies

\`\`\`bash
npm install
\`\`\`

Or with yarn:

\`\`\`bash
yarn install
\`\`\`

### Step 3: Get API Keys

#### OpenWeatherMap API Key

1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to your account's "API keys" section
4. Copy your API key (it may take a few minutes to activate)

#### Google Gemini API Key

1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Get API Key" or "Create API Key"
4. Copy your generated API key

### Step 4: Configure API Keys

You have two options to add your API keys:

#### Option A: Environment Variables (Recommended)

Add the following to your environment:

\`\`\`env
OPENWEATHER_API_KEY=your_openweathermap_api_key_here
GEMINI_API_KEY=your_gemini_api_key_here
\`\`\`

**In v0:**
- Click "Vars" in the left sidebar
- Add `OPENWEATHER_API_KEY` with your OpenWeatherMap key
- Add `GEMINI_API_KEY` with your Gemini key

#### Option B: Direct Code (Development Only)

**For OpenWeatherMap:**

Open `lib/weather-api.ts` and replace:

\`\`\`typescript
const API_KEY = process.env.OPENWEATHER_API_KEY || "YOUR_API_KEY_HERE"
\`\`\`

With:

\`\`\`typescript
const API_KEY = "your_actual_openweathermap_api_key"
\`\`\`

**For Gemini:**

Open `app/api/ai-insights/route.ts` and `app/api/ai-chat/route.ts` and replace:

\`\`\`typescript
const apiKey = process.env.GEMINI_API_KEY
\`\`\`

With:

\`\`\`typescript
const apiKey = "your_actual_gemini_api_key"
\`\`\`

### Step 5: Run the Application

\`\`\`bash
npm run dev
\`\`\`

Or with yarn:

\`\`\`bash
yarn dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Usage

### Basic Operations

**Search for a City**
1. Type the city name in the search bar
2. Press Enter or click the search button
3. View real-time weather data and forecasts

**Use Current Location**
1. Click the location pin icon next to the search bar
2. Allow location access when prompted
3. Weather data loads automatically for your location

**Toggle Temperature Units**
- Click the °C/°F button in the top-right corner
- All temperatures update instantly

**Switch Theme**
- Click the sun/moon icon to toggle between light and dark modes
- Theme preference is saved automatically

### AI Features

**AI Weather Insights**
- Automatically generates personalized weather analysis
- Appears below the temperature hero card
- Includes recommendations for clothing and activities
- Updates when you search for a new location

**AI Chatbot**
1. Click the purple chat bubble in the bottom-right corner
2. Type your weather-related question
3. Get instant AI-powered answers about:
   - Weather conditions
   - What to wear
   - Activity recommendations
   - Travel advice
   - Weather comparisons

### Data Visualization

**24-Hour Chart**
- View hourly temperature trends
- Hover over points for exact values
- Smooth gradient fills show temperature range

**5-Day Temperature Graph**
- Compare daily high and low temperatures
- Line chart with dual-color scheme (orange for highs, blue for lows)
- See temperature patterns at a glance

**Weekly Forecast Cards**
- Scroll horizontally to view all 7 days
- Today's forecast is highlighted
- Shows weather icon, description, and temperature range

---

## Tech Stack

### Frontend Framework
- **Next.js 16** - React framework with App Router
- **React 19** - UI library with latest features
- **TypeScript** - Type-safe development

### Styling & UI
- **Tailwind CSS v4** - Utility-first CSS framework
- **shadcn/ui** - Reusable component library
- **Framer Motion** - Animation library for smooth transitions
- **Lucide Icons** - Beautiful, consistent icon set

### Data Visualization
- **Recharts** - Composable charting library
- Custom chart components for temperature visualization

### AI Integration
- **Google Generative AI** - Gemini 2.0 Flash model
- Custom AI route handlers for insights and chat
- Streaming responses for real-time interaction

### APIs
- **OpenWeatherMap API** - Weather data provider
  - Current weather data
  - 5-day / 3-hour forecast
  - Geolocation-based weather

### State Management
- **React Hooks** - useState, useEffect for local state
- **LocalStorage** - Theme and unit preferences persistence

---

## Project Structure

\`\`\`
weather-dashboard/
├── app/
│   ├── api/
│   │   ├── ai-chat/        # AI chatbot endpoint
│   │   └── ai-insights/    # AI insights endpoint
│   ├── globals.css         # Global styles and theme
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main weather dashboard
│   └── loading.tsx         # Loading state
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── ai-chatbot.tsx      # AI chat popup
│   ├── ai-insights.tsx     # AI insights card
│   ├── daily-comparison.tsx # 5-day chart
│   ├── error-state.tsx     # Error handling
│   ├── forecast-card.tsx   # Daily forecast card
│   ├── temperature-chart.tsx # 24-hour chart
│   ├── temperature-hero.tsx # Main temperature display
│   ├── temperature-insight.tsx # Trend insights
│   ├── weather-info-card.tsx # Info cards
│   └── weather-skeleton.tsx # Loading skeleton
├── lib/
│   ├── temperature-utils.ts # Temperature calculations
│   ├── utils.ts            # Utility functions
│   └── weather-api.ts      # Weather API client
└── README.md
\`\`\`

---

## Features Deep Dive

### Temperature-Driven Design

The application features dynamic gradient backgrounds that change based on the current temperature:

- **Cold (< 10°C / 50°F):** Blue gradients
- **Mild (10-20°C / 50-68°F):** Blue to teal gradients  
- **Warm (20-30°C / 68-86°F):** Orange to yellow gradients
- **Hot (> 30°C / 86°F):** Red to orange gradients

### Glassmorphism Effects

Modern glass-effect cards with:
- Backdrop blur for depth
- Subtle borders and shadows
- Semi-transparent backgrounds
- Smooth hover transitions

### AI Insights Generation

The AI analyzes:
- Current weather conditions
- Temperature trends
- Forecast data
- Time of day
- Season

And provides:
- Clothing recommendations
- Activity suggestions
- Weather warnings
- Travel advice

### Responsive Design

Breakpoints:
- **Mobile:** < 768px (stacked layout)
- **Tablet:** 768px - 1024px (2-column grid)
- **Desktop:** > 1024px (full grid layout)

---

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Opera (latest)

---

## API Rate Limits

### OpenWeatherMap Free Tier
- 60 calls per minute
- 1,000,000 calls per month
- Data update frequency: 10 minutes

### Google Gemini Free Tier
- 15 requests per minute
- 1,500 requests per day
- Rate limits may vary

---

## Troubleshooting

### Weather Data Not Loading

1. Check your OpenWeatherMap API key is correct
2. Ensure API key is activated (can take 10 minutes after creation)
3. Check browser console for error messages
4. Verify internet connection

### AI Features Not Working

1. Confirm GEMINI_API_KEY is set correctly
2. Check API key has no extra spaces
3. Verify Gemini API is enabled in your Google Cloud Console
4. Check rate limits haven't been exceeded

### Dark Mode Not Persisting

1. Clear browser localStorage
2. Check browser allows localStorage
3. Try a different browser

### Location Not Working

1. Allow location permissions in browser
2. Check device location services are enabled
3. Use HTTPS (required for geolocation)

---

## Performance

- **Initial Load:** < 2s
- **Weather Search:** < 1s
- **AI Response:** 2-4s (streaming)
- **Theme Toggle:** Instant
- **Smooth 60fps animations**

---

## Security

- API keys should be stored as environment variables
- Never commit API keys to version control
- Use environment variables in production
- HTTPS recommended for geolocation features

---

## Future Enhancements

Potential features for future releases:
- Weather alerts and notifications
- Multiple location comparison
- Historical weather data
- Weather maps integration
- Social sharing features
- PWA support for offline access
- Multiple language support

---

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## License

This project is licensed under the MIT License.

---

## Credits

- Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
- AI powered by [Google Gemini](https://ai.google.dev/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons by [Lucide](https://lucide.dev/)

---

## Support

For issues, questions, or suggestions:
- Open an issue on the repository
- Contact the development team
- Check the troubleshooting section above

---

<div align="center">

Made with ❤️ using Next.js, TypeScript, and AI

**[⬆ Back to Top](#weatherpro---ai-powered-weather-dashboard)**

</div>
