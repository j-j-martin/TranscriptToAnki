import OpenAI from "openai";
import { NextResponse } from "next/server";

const client = new OpenAI(); // nutzt automatisch process.env.OPENAI_API_KEY

export async function POST(req: Request) {
  try {
    const { transcript, systemPrompt } = await req.json();

    if (typeof transcript !== "string" || !transcript.trim()) {
      return NextResponse.json(
        { error: "Bitte gib ein Transkript ein." },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "OPENAI_API_KEY fehlt." },
        { status: 500 }
      );
    }

    const response = await client.responses.create({
      model: "gpt-6-luna",
      instructions:
        typeof systemPrompt === "string" && systemPrompt.trim()
          ? systemPrompt
          : "Du bist ein präziser Assistent für Textextraktion.",
      input: transcript,
    });

    return NextResponse.json({ result: response.output_text ?? "" });
  } catch (error: unknown) {
    console.error("OpenAI API / Server Error:", error);

    if (error instanceof OpenAI.APIError) {
      return NextResponse.json(
        { error: error.message || "Fehler bei der OpenAI-Anfrage" },
        { status: error.status ?? 500 }
      );
    }

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Interner Serverfehler",
      },
      { status: 500 }
    );
  }
}