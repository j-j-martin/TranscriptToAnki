"use client";

import { useState } from "react";
import { TranscriptForm } from "@/components/TranscriptForm";
import { FlashcardPreview } from "@/components/FlashcardPreview";

const DEFAULT_SYSTEM_PROMPT = `Du bist ein Experte für effektives Lernen und erstellst präzise Anki-Karteikarten aus dem gegebenen Transkript.
Regeln:
- Gib ausschließlich die Karten im Format "Vorderseite;Rückseite" aus (eine Karte pro Zeile).
- Verwende keine Aufzählungszeichen, Nummerierungen, Überschriften oder einleitenden Text.
- Verwende innerhalb von Vorder- oder Rückseite keine weiteren Semikolons.
- Konzentriere dich auf Kernkonzepte, Definitionen und wichtige Zusammenhänge.
- Nur Dinge ausgeben, die für die AZ-104-Prüfung relevant sind.
- Kurz fassen. Lieber einige Karten mehr als zu lange Karten.
- Fließtext auf deutsch, Azure-Begriffe auf englisch.`;

export default function Home() {
  const [transcript, setTranscript] = useState("");
  const [systemPrompt, setSystemPrompt] = useState(DEFAULT_SYSTEM_PROMPT);
  const [rawOutput, setRawOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript, systemPrompt }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Etwas ist schiefgelaufen.");
      }

      setRawOutput(data.result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col gap-10 py-16 px-6 sm:px-12 bg-white dark:bg-black">
        {/* Header */}
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
            Transkript zu Anki
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400">
            Wandle Vorlesungen, Notizen oder Texte automatisch in importierbare{" "}
            <code className="rounded bg-black/[.06] px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-white/[.08]">
              Vorderseite;Rückseite
            </code>{" "}
            Karteikarten um.
          </p>
        </div>

        {/* Eingabe-Komponente */}
        <TranscriptForm
          transcript={transcript}
          setTranscript={setTranscript}
          systemPrompt={systemPrompt}
          setSystemPrompt={setSystemPrompt}
          onGenerate={handleGenerate}
          isLoading={isLoading}
        />

        {/* Fehlermeldung */}
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/50 dark:text-red-400">
            {error}
          </div>
        )}

        {/* Vorschau & Download-Komponente */}
        <FlashcardPreview
          rawOutput={rawOutput}
          setRawOutput={setRawOutput}
        />
      </main>
    </div>
  );
}