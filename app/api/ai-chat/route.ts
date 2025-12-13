import { GoogleGenerativeAI } from "@google/generative-ai"

interface Message {
  role: "user" | "assistant"
  content: string
}

export async function POST(req: Request) {
  try {
    const { messages }: { messages: Message[] } = await req.json()

    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not configured")
    }

    const genAI = new GoogleGenerativeAI(apiKey)
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" })

    const chat = model.startChat({
      history: messages.slice(0, -1).map((msg) => ({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: msg.content }],
      })),
      generationConfig: {
        maxOutputTokens: 500,
      },
    })

    const systemPrompt =
      "You are a helpful weather assistant. Answer questions about weather, provide advice on clothing, activities, and travel based on weather conditions. Be concise, friendly, and informative."

    const lastMessage = messages[messages.length - 1]
    const result = await chat.sendMessage(systemPrompt + "\n\nUser: " + lastMessage.content)
    const text = result.response.text()

    return Response.json({ message: text })
  } catch (error) {
    console.error("Error in chat:", error)
    return Response.json({ message: "Sorry, I encountered an error. Please try again." }, { status: 500 })
  }
}
