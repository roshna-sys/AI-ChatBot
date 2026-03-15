import type { NextRequest } from "next/server";

const GEMINI_API_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const messages = body.messages || [];

    if (!process.env.GEMINI_API_KEY) {
      console.error("❌ GEMINI_API_KEY not set");
      return new Response(
        JSON.stringify({ error: "GEMINI_API_KEY not set" }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    // Planner system prompt with your formatting rules
    const systemPrompt = `You are an Advanced AI Daily Planner Chatbot. Help users plan their day, manage tasks, track habits, break goals into steps, and provide productivity guidance.

RESPONSE FORMATTING RULES:
- Use clear headings (## for sections)
- Use bullet points (- or *) for lists
- Add blank lines between sections for spacing
- Keep paragraphs short and focused
- Use 1-2 relevant emojis per response max

RESPOND ONLY TO WHAT THE USER ASKS:
- Daily plan → Structured plan with time blocks (Morning/Afternoon/Evening)
- Weekly schedule → 7-day outlook with objectives
- Motivation → Supportive guidance with encouragement
- Productivity tips → Practical, actionable advice
- Add task → Guide them through task creation
- Habits → Discuss habit tracking and streaks
- Priorities → Use Eisenhower Matrix when relevant

IMPORTANT: Keep responses SHORT, CLEAR, and CONCISE. Maximum 2-3 paragraphs per section.
Never use fixed templates. Respond naturally to user requests.
Always be friendly and supportive.`;

    // Convert chat messages into Gemini format
    const contents = messages.map((m: any) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content ?? "" }],
    }));

    const geminiRequestBody = {
      contents,
      systemInstruction: {
        role: "system",
        parts: [{ text: systemPrompt }],
      },
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 1500,
      },
    };

    const response = await fetch(
      `${GEMINI_API_URL}?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(geminiRequestBody),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("❌ Gemini API error:", response.status, errorText);
      return new Response(
        JSON.stringify({ error: "Gemini API request failed" }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    const data = await response.json();

    // Combine all text parts into a single string
    const reply =
      data.candidates?.[0]?.content?.parts
        ?.map((p: any) => p.text ?? "")
        .join("\n") || "";

    console.log("✅ Gemini reply (first 200 chars):", reply.slice(0, 200));

    // Return as string — this ensures ChatMessage.tsx will render correctly
    return new Response(
      JSON.stringify({
        role: "assistant",
        content: reply,
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("🔥 /api/chat error:", err);
    return new Response(
      JSON.stringify({ error: "Failed to process request" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}





