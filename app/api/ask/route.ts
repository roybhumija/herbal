import { generateText } from "ai"

export async function POST(req: Request) {
  const { question } = await req.json()

  const system = `
You are an educational herbal assistant focusing on AYUSH/traditional medicinal plants.
Provide concise, safe, citation-style answers referencing plant names, general properties, and traditional uses.
Never provide diagnosis or medical advice. Include a clear disclaimer at the end.
If you are unsure, say so and suggest consulting a qualified practitioner.
`
  const { text } = await generateText({
    model: "openai/gpt-5-mini",
    system,
    prompt: `Question: ${question}\nAnswer:`,
  })

  const withDisclaimer =
    text.trim() +
    "\n\nDisclaimer: For education only. Not medical advice. Consult a qualified practitioner for personal health decisions."

  return new Response(JSON.stringify({ answer: withDisclaimer }), {
    headers: { "Content-Type": "application/json" },
  })
}
