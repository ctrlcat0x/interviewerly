# Interviewerly

An interactive, browser-based AI mock interview playground built with Next.js (App Router), React, Tailwind CSS v4, and Zustand. It simulates a short interview: the AI speaks pre-recorded prompts, the candidate records replies, and a transcript is produced.

## Features

- Animated AI and Candidate panels with radiating ring pulse when speaking/recording
- Corner mic indicator that appears while speaking/recording
- Timed candidate turns with inline circular progress
- Local audio playback for AI prompts (Howler)
- Transcript collection and download
- Simple state management (Zustand)

## Quick start

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

> npm and yarn will also work: replace `pnpm` with your preferred package manager.

## Build

```bash
pnpm build
pnpm start
```

## Tech stack

- Next.js 15 (App Router)
- React 19
- Tailwind CSS v4
- Zustand for app state
- Howler for audio playback
- Lucide for icons

## Project layout

```
src/
  app/                # Next.js app router and global styles
  components/         # UI components (AIInterviewer, CandidateView, etc.)
  hooks/              # App hooks (audio, mic, transcription, flow)
  store/              # Zustand store
  utils/              # Utilities (e.g., time)
public/               # Static assets (audio lines, logo)
```

## Configuration

Audio prompt files are placed in `public/` as `line1.mp3`, `line2.mp3`, `line3.mp3`. Replace them to customize the script.

## Usage notes

- Enter a name and click Start to begin. The AI speaks, then your recording turn begins with a visible countdown. The process repeats for the next prompt.
- At the end, you can download the transcript.

## Documentation

For a deeper look at hooks, state, and component behaviors, see [docs.md](./docs.md).

## Contributing

- Keep code readable and strongly typed.
- Follow the existing styling and component conventions.
- Run `pnpm lint` and fix diagnostics before commits.

## License

MIT
