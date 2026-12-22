# Transcript to Anki

A lightweight Next.js web application that converts lecture transcripts, study notes, or articles into Anki-ready flashcards (`Front;Back` format) using the OpenAI API.

## Features

- **AI-Powered Flashcard Generation:** Extracts key concepts, definitions, and relationships from pasted transcripts using OpenAI's Responses API.
- **Customizable System Prompt:** Tailor the generation rules directly in the UI (pre-configured for German/English AZ-104 Azure study notes by default).
- **Interactive Preview & Inline Editing:** Review generated cards in a clean table, edit front and back text directly, or remove unwanted cards before exporting.
- **Safe `.txt` Export:** Downloads a semicolon-separated `.txt` file with automatic CSV-style quoting (`"..."`) so multiline content and quotes import cleanly into Anki.
- **Dark Mode Support:** Automatically adapts to system light/dark appearance via Tailwind CSS.

## Tech Stack

- **Framework:** Next.js (App Router)

- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **AI SDK:** `openai` (Responses API)
- **Icons:** `lucide-react`

## Getting Started

### Prerequisites

- Node.js 18+
- An OpenAI API key

### Installation

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env.local` file in the root directory and add your OpenAI API key:
   ```env
   OPENAI_API_KEY=sk-your-openai-api-key
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production & Local Background Hosting (PM2)

To run the app permanently on a fixed local port (e.g., `3050`):

```bash
npm run build
PORT=3050 pm2 start npm --name "anki-gen" -- run start -- -p 3050
pm2 save
```

To update the running instance after code changes:

```bash
npm run build && pm2 restart anki-gen
```

## Importing into Anki

1. Click **Als .txt herunterladen** to export your flashcards.
2. Open **Anki** on desktop and click **Import File**.
3. Select the downloaded `.txt` file.
4. Set **Field separator** to **Semicolon (`;`)** and confirm the import.

## Project Structure

```text
├── app/
│   ├── api/
│   │   └── generate/
│   │       └── route.ts         # Server-side OpenAI API endpoint
│   └── page.tsx                 # Main UI & state management
├── components/
│   ├── TranscriptForm.tsx       # Transcript input & collapsible system prompt
│   └── FlashcardPreview.tsx     # Editable flashcard table & .txt exporter
└── types/
    └── Card.ts                  # Flashcard TypeScript interface
```