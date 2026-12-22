"use client";

import { Card } from "@/types/Card";
import { Trash2 } from "lucide-react";

interface FlashcardPreviewProps {
  cards: Card[];
  setCards: (val: Card[]) => void;
}

export function FlashcardPreview({
  cards,
  setCards,
}: FlashcardPreviewProps) {
  if (!cards) return null;

  const quote = (text: string) => `"${text.replace(/"/g, '""')}"`;

  // Download als .txt Datei auslösen
  const handleDownload = () => {
    const joinedText = cards
      .map((card) => `${quote(card.front)};${quote(card.back)}`)
      .join("\n");
    const blob = new Blob([joinedText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `anki-karten-${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCardDeletion = (idx: number) => {
    setCards(cards.filter((_, index) => index !== idx));
  };

  const handleCardChange = (
    idx: number,
    field: keyof Card,
    value: string
  ) => {
    setCards(
      cards.map((card, index) =>
        index === idx ? { ...card, [field]: value } : card
      )
    );
  };

  return (
    <div className="flex flex-col gap-6 w-full pt-8 border-t border-zinc-200 dark:border-zinc-800">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            Vorschau ({cards.length} Karten)
          </h2>
          <p className="text-sm text-zinc-500">
            Importiere die Datei in Anki mit Semikolon (;) als Trennzeichen.
          </p>
        </div>

        <button
          onClick={handleDownload}
          className="flex h-10 items-center justify-center gap-2 rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-5 text-sm font-medium text-zinc-900 dark:text-zinc-100 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          ↓ Als .txt herunterladen
        </button>
      </div>

      {/* Visuelle Tabellen-Vorschau */}
      {cards.length > 0 && (
        <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-b border-zinc-200 dark:border-zinc-800">
              <tr>
                <th className="py-3 px-4 font-medium w-1/2">Vorderseite</th>
                <th className="py-3 px-4 font-medium w-1/2">Rückseite</th>
                <th className="py-3 px-3 font-medium w-12 text-right">
                  <span className="sr-only">Aktionen</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 bg-white dark:bg-zinc-950">
              {cards.map((card, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/50"
                >
                  <td className="py-2 px-3 align-top">
                    <textarea
                      value={card.front}
                      onChange={(e) =>
                        handleCardChange(idx, "front", e.target.value)
                      }
                      rows={2}
                      className="w-full resize-y rounded-lg border border-transparent bg-transparent px-2 py-1.5 text-zinc-900 transition-colors hover:border-zinc-200 focus:border-zinc-400 focus:bg-white focus:outline-none dark:text-zinc-100 dark:hover:border-zinc-800 dark:focus:border-zinc-600 dark:focus:bg-zinc-900"
                    />
                  </td>
                  <td className="py-2 px-3 align-top">
                    <textarea
                      value={card.back}
                      onChange={(e) =>
                        handleCardChange(idx, "back", e.target.value)
                      }
                      rows={2}
                      className="w-full resize-y rounded-lg border border-transparent bg-transparent px-2 py-1.5 text-zinc-600 transition-colors hover:border-zinc-200 focus:border-zinc-400 focus:bg-white focus:outline-none dark:text-zinc-300 dark:hover:border-zinc-800 dark:focus:border-zinc-600 dark:focus:bg-zinc-900"
                    />
                  </td>
                  <td className="py-2.5 px-3 text-right align-top">
                    <button
                      onClick={() => handleCardDeletion(idx)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 dark:text-zinc-500 dark:hover:bg-red-950/60 dark:hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}