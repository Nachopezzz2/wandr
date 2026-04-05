import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { destination, origin, startDate, endDate, nights, travelers, budget, pace, interests, accommodation } = body;

    const prompt = `Generá un itinerario de viaje completo en JSON.

Datos del viaje:
- Destino: ${destination}
- Origen: ${origin}
- Fechas: ${startDate} al ${endDate} (${nights || 7} noches)
- Viajeros: ${travelers}
- Presupuesto: ${budget === "budget" ? "Ajustado/económico" : budget === "comfort" ? "Cómodo/moderado" : "Premium/sin límites"}
- Ritmo: ${pace}/5 (1=muy tranquilo, 5=intenso)
- Intereses: ${(interests || []).join(", ")}
- Alojamiento: ${accommodation}

Respondé SOLO con JSON válido con esta estructura:
{
  "itinerary": [
    {
      "day": 1,
      "date": "Fecha del día",
      "activities": [
        {
          "id": "1-1",
          "time_of_day": "morning",
          "name": "Nombre",
          "description": "Descripción breve",
          "duration_hours": 2,
          "cost_estimate": "Gratis o $XX",
          "location": "Zona o lugar específico",
          "category": "Turismo/Gastronomía/Cultura/etc"
        }
      ]
    }
  ]
}

Generá ${nights || 7} días. ${pace <= 2 ? "2-3 actividades por día." : pace >= 4 ? "5-6 actividades por día." : "3-4 actividades por día."}
Distribuí las actividades entre morning, afternoon y evening.
Incluí costos reales aproximados en USD.
Nunca inventes lugares que no existan.`;

    const response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 4096,
      system: "Sos un experto planificador de viajes con 20 años de experiencia. Generás itinerarios detallados, prácticos y personalizados en español rioplatense. Siempre respondés con JSON válido. Nunca usás emojis.",
      messages: [{ role: "user", content: prompt }],
    });

    const text = response.content[0].type === "text" ? response.content[0].text : "{}";
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("No JSON in response");
    return NextResponse.json(JSON.parse(match[0]));
  } catch (err) {
    console.error(err);
    return NextResponse.json({ itinerary: [] }, { status: 200 });
  }
}
