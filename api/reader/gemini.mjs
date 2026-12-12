export const geminiInteractions = "https://generativelanguage.googleapis.com/v1beta/interactions"
export const defaultGeminiModel = "gemini-3.5-flash-lite"

export function geminiRequest({ apiKey, model = defaultGeminiModel }, prompt, excerpt, schema) {
  return {
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
      "Api-Revision": "2026-05-20",
    },
    body: {
      model,
      store: false,
      system_instruction: prompt,
      input: JSON.stringify(excerpt),
      generation_config: { thinking_level: "minimal", max_output_tokens: 1400 },
      response_format: { type: "text", mime_type: "application/json", schema },
    },
  }
}

export function geminiOutput(body) {
  if (body?.status !== "completed" || !Array.isArray(body.steps)) return null
  const output = body.steps.filter(step => step?.type !== "thought")
  if (output.length !== 1 || output[0]?.type !== "model_output") return null
  const { content } = output[0]
  if (!Array.isArray(content) || content.length !== 1 || content[0]?.type !== "text") return null
  return { model: body.model, text: content[0].text }
}

export async function geminiBadRequest(response) {
  const body = await response.json().catch(() => null)
  const details = body?.error?.details
  if (Array.isArray(details) && details.some(detail => detail?.reason?.startsWith?.("API_KEY_"))) {
    return "denied"
  }
  return "malformed"
}
