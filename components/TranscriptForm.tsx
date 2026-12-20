"use client";

import { useState } from "react";

interface TranscriptFormProps {
  transcript: string;
  setTranscript: (val: string) => void;
  systemPrompt: string;
  setSystemPrompt: (val: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

export function TranscriptForm({
  transcript,
  setTranscript,
  systemPrompt,
  setSystemPrompt,
  onGenerate,
  isLoading,
}: TranscriptFormProps) {
  const [showPrompt, setShowPrompt] = useState(false);

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Einklappbarer System-Prompt */}
      <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 bg-zinc-50/50 dark:bg-zinc-900/50">
        <button
          type="button"
          onClick={() => setShowPrompt(!showPrompt)}
          className="flex items-center justify-between w-full text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white"
        >
          <span>System-Prompt anpassen</span>
          <span className="text-xs text-zinc-500">
            {showPrompt ? "▲ Ausblenden" : "▼ Bearbeiten"}
          </span>
        </button>

        {showPrompt && (
          <div className="mt-3">
            <textarea
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              rows={4}
              className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 p-3 text-sm font-mono text-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-100"
              placeholder="Anweisungen für die KI..."
            />
            <p className="mt-1 text-xs text-zinc-500">
              Tipp: Stelle sicher, dass das Format{" "}
              <code className="bg-zinc-200 dark:bg-zinc-800 px-1 rounded">
                Vorderseite;Rückseite
              </code>{" "}
              verlangt wird.
            </p>
          </div>
        )}
      </div>

      {/* Transkript Eingabe */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="transcript"
          className="text-sm font-medium text-zinc-800 dark:text-zinc-200"
        >
          Transkript / Lerntext einfügen
        </label>
        <textarea
          id="transcript"
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          rows={8}
          placeholder="Füge hier dein Vorlesungstranskript, deine Notizen oder einen Artikel ein..."
          className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 p-4 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-100"
        />
      </div>

      {/* Submit Button */}
      <button
        onClick={onGenerate}
        disabled={isLoading || !transcript.trim()}
        className="flex h-12 w-full sm:w-auto sm:self-end items-center justify-center rounded-full bg-zinc-900 dark:bg-zinc-50 px-8 text-sm font-medium text-white dark:text-zinc-900 transition-colors hover:bg-zinc-700 dark:hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? "Generiere Karten..." : "Anki-Karten erstellen"}
      </button>
    </div>
  );
}