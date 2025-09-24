# Interviewerly - AI-Assisted Interview Simulation

Interviewerly is a frontend-only Next.js app that simulates a live interview between an AI interviewer and a human candidate. It uses mocked streamed AI audio, client-side microphone capture, and browser Web Speech API transcription (transcripts are kept hidden during sessions and downloadable at the end).

Overview

- Next.js App Router + React + TypeScript
- Tailwind CSS for styling
- Zustand for simple state
- Mocked AI audio via local file playback (Howler + Web Audio principles)
- Real-time STT via browser Web Speech API

Architecture & Approach

- Audio streaming: Local `public/interview-question.mp3` is played sequentially to simulate streamed audio. See `src/hooks/useAudioStream.ts`.
- STT: Browser-native `SpeechRecognition` (Web Speech API) collects interim and final results and stores them in memory. See `src/hooks/useTranscription.ts`.
- Storage: Transcripts are stored in-memory (Zustand). At session end the app generates `interviewerly-transcript.json` and `interviewerly-transcript.txt` for download.

Setup

1. Clone repo.
2. npm install
3. Copy `.env.example` to `.env.local` (no keys required)
4. Add a sample MP3 to `public/interview-question.mp3` (a short voice clip) — this repo includes a placeholder reference.
5. npm run dev
6. Open http://localhost:3000

Notes

- STT works best in Chromium-based browsers (Chrome). Some browsers do not support the Web Speech API.
- This is a frontend-only mock; the audio stream is simulated locally.

Known limitations & future work

- Web Speech accuracy and availability depends on the browser.
- Replace mock stream with a real WebSocket audio backend for true streaming.
- Add persistent session storage and server-side processing for transcripts.

AI Assistance
This project used code-generation tools to scaffold boilerplate (hooks and components) and was reviewed and adjusted manually.
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
