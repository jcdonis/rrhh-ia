import type { APIRoute } from "astro"

const OPENROUTER_API_KEY = import.meta.env.OPENROUTER_API_KEY
const OPENROUTER_API_URL = import.meta.env.OPENROUTER_API_URL || "https://openrouter.ai/api/v1/chat/completions"
const OPENROUTER_MODEL = import.meta.env.OPENROUTER_MODEL || "google/gemini-flash-1.5"
const APP_REFERER = import.meta.env.APP_REFERER || "http://localhost:4321"
const MAX_TOKENS = import.meta.env.MAX_TOKENS || 1000

interface OpenRouterRequest {
  model: string
  messages: Array<{
    role: "system" | "user" | "assistant"
    content: string
  }>
  max_tokens?: number
  temperature?: number
}

interface OpenRouterResponse {
  choices?: Array<{
    message?: {
      content: string
    }
  }>
}

async function generateContentWithBackoff(prompt: string, retries = 3, delay = 1000): Promise<string> {
  try {
    const payload: OpenRouterRequest = {
      model: OPENROUTER_MODEL,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      max_tokens: MAX_TOKENS,
      temperature: 0.7,
    }

    const response = await fetch(OPENROUTER_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENROUTER_API_KEY}`,
        "HTTP-Referer": APP_REFERER,
        "X-Title": "HR AI Dashboard",
      },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      if (response.status === 429 && retries > 0) {
        await new Promise((res) => setTimeout(res, delay))
        return generateContentWithBackoff(prompt, retries - 1, delay * 2)
      }
      throw new Error(`API call failed with status: ${response.status}`)
    }

    const result: OpenRouterResponse = await response.json()
    if (result.choices && result.choices.length > 0 && result.choices[0].message && result.choices[0].message.content) {
      return result.choices[0].message.content
    } else {
      throw new Error("No content found in the API response.")
    }
  } catch (error) {
    console.error("Error generating content:", error)
    return "Hubo un error al generar la descripción del puesto. Por favor, inténtalo de nuevo."
  }
}

export const POST: APIRoute = async ({ request }) => {
  try {
    if (!OPENROUTER_API_KEY) {
      return new Response(JSON.stringify({ error: "OpenRouter API key not configured" }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      })
    }

    // Parse request body
    const { description } = await request.json()

    // Validate input
    if (!description || typeof description !== "string" || description.trim().length === 0) {
      return new Response(JSON.stringify({ error: "Description is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      })
    }

    // Limit input length for security
    if (description.length > 1000) {
      return new Response(JSON.stringify({ error: "Description too long (max 1000 characters)" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      })
    }

    const fullPrompt = `Actúa como un reclutador experto para una empresa argentina de comercialización de acero inoxidable llamada Famiq S.R.L. Crea una descripción de puesto profesional y atractiva. Aquí está la descripción del puesto que me proporcionaste: "${description}". No incluyas etiquetas de marcado como HTML o Markdown en la respuesta.`

    const generatedText = await generateContentWithBackoff(fullPrompt)

    return new Response(JSON.stringify({ content: generatedText }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    })
  } catch (error) {
    console.error("API Error:", error)
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    })
  }
}
