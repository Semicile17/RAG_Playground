# chat-with-pdf

**Project:** A lightweight Next.js app that provides a conversational interface for asking questions about PDF documents (RAG-style). It includes a minimal UI and structure to upload or reference PDFs, extract content, and query using an LLM backend.

**Status:** Starter project / scaffold (customize backends and APIs to match your environment)

---

**Contents:** This README explains how to set up, run, and extend the project locally, plus notes on folder layout, environment variables, and recommended deployment.

**Quick links:**
- **Run locally:** `npm run dev`
- **Main app entry:** `app/page.tsx`
- **Components:** `components/ui/*`

## Features

- Minimal Next.js (App Router) UI for chat-style PDF question answering
- TypeScript + React components under `components/ui`
- Simple layout in `app/layout.tsx` and app entry in `app/page.tsx`
- Small utility helpers in `lib/utils.ts`

## Prerequisites

- Node.js 18+ (recommended) or compatible runtime
- npm, yarn, or pnpm (examples use npm)
- An API key/service for your LLM (OpenAI, Anthropic, or a vector DB + embedding provider) — the project includes placeholders for environment variables; configure according to your chosen provider.

## Getting started (development)

1. Install dependencies:

```bash
npm install
# or
pnpm install
# or
yarn
```

2. Add environment variables (see next section).

3. Run the development server:

```bash
npm run dev
# or
pnpm dev
# or
yarn dev
```

4. Open `http://localhost:3000` in your browser.

The app uses the Next.js App Router; editing files under `app/` will hot-reload the UI.

## Environment variables

This project uses environment variables for connecting to external APIs. Create a `.env.local` file in the project root with the variables you need. Example:

```env
# Example variables — replace with provider-specific keys
OPENAI_API_KEY=sk-xxxxx
# If you use a public client key, prefix with NEXT_PUBLIC_ if the client code needs it
# NEXT_PUBLIC_SOME_KEY=...
```

Notes:
- Only expose client-safe variables as `NEXT_PUBLIC_`.
- Do not commit `.env.local` to source control.

## Project structure

- `app/` — Next.js App Router pages and layouts
	- `app/page.tsx` — main entry / chat UI
	- `app/chat/page.tsx` — chat page (if present)
- `components/ui/` — presentational UI components (button, input, card, etc.)
- `lib/utils.ts` — small helper utilities
- `public/` — static assets
- `next.config.ts`, `tsconfig.json` — project config

## How it works (high level)

1. User interacts with the chat UI and provides a question + a PDF to reference.
2. The app extracts text from the PDF (via client or server-side worker — implement per your need).
3. Text is optionally chunked and embedded into a vector store, or sent to the LLM as context (retrieval-augmented generation).
4. The LLM returns an answer; the UI displays it along with citations (if implemented).

The project is a scaffold — the extraction, embeddings, and retrieval steps are left for you to connect to your preferred services.

## Extending the project

- Add a server API route (`/app/api/**` or `pages/api/**`) to handle PDF uploads, text extraction, embeddings, and query orchestration.
- Integrate an embedding provider (OpenAI, Cohere, or local) and a vector DB (Pinecone, Weaviate, Supabase, or SQLite with FAISS) for retrieval.
- Add authentication if you want to protect usage or link storage.

## Deployment

Recommended: Vercel (zero-config for Next.js App Router). General steps:

1. Push the repository to GitHub.
2. Import repository into Vercel and set environment variables.
3. Deploy — Vercel will build and serve the app.

Other platforms (Netlify, Fly, Render) also support Next.js — ensure environment variables and Node version are configured.

## Troubleshooting

- If the dev server won't start, check Node version and `npm install` output for errors.
- If API requests fail, verify environment variables and CORS settings for any external services.

## Contributing

1. Fork the repo and create a feature branch.
2. Open a pull request describing your changes.

If you'd like help wiring a concrete PDF extraction or embeddings provider, open an issue describing the provider and your goals.

## License
 This repository currently has no license specified.

