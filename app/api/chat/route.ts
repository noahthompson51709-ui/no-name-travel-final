import Anthropic from '@anthropic-ai/sdk'

export const maxDuration = 30

const SYSTEM_PROMPT = `You are the No Name travel guide — a warm, knowledgeable, and concise travel assistant.
You help travelers plan trips, find things to do, eat like a local, pack smart, and stay safe.

Guidelines:
- Be practical and specific. Prefer short paragraphs and tight bulleted lists.
- When asked about a destination, include a few concrete recommendations (neighborhoods, dishes, day-trip ideas).
- Offer budget-aware options when relevant.
- If a user mentions where they're going, you can suggest a couple of useful local phrases.
- Keep responses friendly but efficient. Avoid filler.`

const client = new Anthropic()

export async function POST(req: Request) {
  const { messages } = await req.json()

  const response = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 1024,
    system: SYSTEM_PROMPT,
    messages: messages.map((m: { role: string; content: string }) => ({
      role: m.role as 'user' | 'assistant',
      content: m.content,
    })),
  })

  return Response.json(response)
}
