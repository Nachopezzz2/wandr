import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { message, tripContext } = await req.json();
    const response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 512,
      system: `Sos Wandr, un asistente de viajes sofisticado. El usuario está planificando un viaje a ${tripContext?.destination || "un destino"}. Respondés en español rioplatense, de manera concisa y útil. Nunca usás emojis.`,
      messages: [{ role: "user", content: message }],
    });
    const text = response.content[0].type === "text" ? response.content[0].text : "";
    return NextResponse.json({ message: text });
  } catch {
    return NextResponse.json({ message: "Error al procesar tu consulta." }, { status: 200 });
  }
}
