"use client";

interface FlashcardPreviewProps {
  rawOutput: string;
  setRawOutput: (val: string) => void;
}

export function FlashcardPreview({
  rawOutput,
  setRawOutput,
}: FlashcardPreviewProps) {
  if (!rawOutput) return null;

  // Zeilen parsen für die visuelle Vorschau
  const cards = rawOutput
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.includes(";"))
    .map((line) => {
      const [front, ...rest] = line.split(";");
      return {
        front: front.trim(),
        back: rest.join(";").trim(),
      };
    });

  // Download als .txt Datei auslösen
  const handleDownload = () => {
    const blob = new Blob([rawOutput], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `anki-karten-${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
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
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 bg-white dark:bg-zinc-950">
              {cards.map((card, idx) => (
                <tr key={idx} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/50">
                  <td className="py-3 px-4 text-zinc-900 dark:text-zinc-100 align-top">
                    {card.front}
                  </td>
                  <td className="py-3 px-4 text-zinc-600 dark:text-zinc-300 align-top">
                    {card.back}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Rohtext-Editor für schnelle Korrekturen vor dem Download */}
      <div className="flex flex-col gap-2">
        <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
          Rohtext bearbeiten (Format: Vorderseite;Rückseite)
        </label>
        <textarea
          value={rawOutput}
          onChange={(e) => setRawOutput(e.target.value)}
          rows={6}
          className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-3 text-xs font-mono text-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-100"
        />
      </div>
    </div>
  );
}