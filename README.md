# Interviewerly

An interactive, browser-based AI-powered live interview simulation built with Next.js (App Router), React, Tailwind CSS, and Zustand. This frontend module simulates a conversational interview between an AI interviewer and a human candidate, featuring streamed audio playback for the AI, real-time microphone capture and background transcription for the candidate, and a professional UI that distinguishes roles without displaying live transcripts.

## Objective

This project implements a frontend-only module for simulating a live AI interview, integrating:
- Low-latency audio playback for AI interviewer prompts.
- Real-time microphone capture and speech-to-text (STT) transcription for candidate responses.
- Local storage of transcripts without display during the session.
- A clear, accessible UI with visual feedback for turns, microphone state, and playback status.

The simulation uses pre-recorded audio files for AI prompts (mocking a backend stream) and processes candidate audio entirely on the client side.

## Features

- **Animated Panels**: Distinct AI interviewer and candidate panels with radiating ring pulses during speaking/recording.
- **Mic Indicator**: Corner indicator for active microphone or recording states.
- **Timed Turns**: Sequential conversational flow with circular progress timers for candidate responses (e.g., 30-60 seconds per turn).
- **Audio Playback**: Local playback of AI prompts using Howler.js for low-latency handling.
- **Background Transcription**: Real-time STT using the browser's Web Speech API; transcripts stored locally without UI exposure.
- **Post-Session Download**: "Download Transcripts" button to export interim and final transcripts as JSON.
- **State Management**: Simple, reactive updates via Zustand for interview flow, audio states, and transcripts.
- **Accessibility**: Keyboard navigation (e.g., Tab for controls, Enter to start/stop) and visible focus states.

## Architecture and Approach

### Overall Structure
- **Modular Components**: The app uses Next.js App Router for routing and layout. Core UI is split into `AIInterviewer` (displays AI avatar and playback status), `CandidateView` (handles mic input and timer), and `InterviewFlow` (orchestrates turns). Hooks manage isolated concerns like audio, mic, and transcription.
- **State Management**: Zustand store tracks global state (e.g., current turn, transcripts array, audio status) with minimal selectors for reactivity. No complex reducers needed for this scope.
- **Flow Control**: Interview progresses via a state machine: Start → AI Turn (play audio) → Candidate Turn (capture/transcribe) → Next Prompt. Errors (e.g., mic denial) pause and notify via UI toasts.

### Audio Streaming (AI Interviewer)
- **Approach**: Simulated backend stream using local MP3 files (`public/line1.mp3`, etc.) played sequentially with Howler.js. This mocks HLS/WebSocket by chunking playback if needed, but for demo, full-file playback suffices with low latency (~100ms).
- **Transport States**: Handled via Howler events (e.g., `onplay`, `onend`, `onloaderror`). UI shows "Connecting...", "Playing", "Paused", or "Error" with retry button.
- **Rationale**: Howler provides cross-browser audio control without Web Audio API complexity for basic needs.

### STT Approach (Candidate Transcription)
- **Approach**: Browser-native Web Speech API (`SpeechRecognition`) for real-time, client-side transcription. Captures via `MediaDevices.getUserMedia()`; interim results update in background, finals trigger on end-of-speech detection.
- **No Display During Session**: Transcripts accumulate in Zustand store but are hidden; only exposed post-session via download.
- **Rationale**: Purely frontend, no cloud keys needed (avoids privacy risks). Fallback alert if API unsupported (e.g., Safari partial support).

### Local Storage
- **Approach**: Transcripts stored as JSON array in-memory during session, then downloaded as `interview-transcript.json` using `Blob` and `URL.createObjectURL`. No File System API used (browser limitation); relies on user-initiated download.
- **Format**: `{ turn: number, speaker: 'AI'|'Candidate', audioDuration: ms, transcript: string, timestamp: ISO }`.
- **Rationale**: Keeps data strictly local; complies with "no server transmission" policy.

---

**Repository Structure**:
```
.
├── src/
│   ├── app/              # Next.js pages, globals.css
│   ├── components/       # UI: AIInterviewer.tsx, CandidateView.tsx, etc.
│   ├── hooks/            # Custom: useAudioPlayback.ts, useSTT.ts, useInterviewFlow.ts
│   ├── store/            # Zustand: interviewStore.ts
│   └── utils/            # Helpers: formatTime.ts
├── public/               # Assets: line1.mp3, logo.svg
├── docs.md               # Hook/component deep-dive
├── README.md             # This file
├── package.json          # Scripts: dev, build, lint
└── .env.example          # Env template
```

## Setup and Run Instructions

1. Clone the repository:
   ```
   git clone <your-repo-url>
   cd interviewerly
   ```

2. Install dependencies:
   ```
   npm install
   ```
   (pnpm or yarn also supported.)

3. Run in development:
   ```
   npm run dev
   ```
   Open http://localhost:3000.

4. Build for production:
   ```
   npm run build
   npm start
   ```

The project runs on macOS/Windows with Node.js 18+. Audio files (`line1.mp3`–`line3.mp3`) must be in `public/`; replace with custom prompts.

## Libraries/Frameworks Used and Rationale

| Library/Framework | Version | Rationale |
|-------------------|---------|-----------|
| **Next.js** | 15 (App Router) | Server-side rendering optional; enables fast SSR for initial load, file-based routing, and built-in optimizations. Chosen over plain React for production-ready structure. |
| **React** | 19 | Core UI library; hooks for state/effects. Latest for improved concurrent features. |
| **Tailwind CSS** | v4 | Utility-first styling for rapid, responsive design. Integrates seamlessly with Next.js; ensures consistent, professional UI without custom CSS bloat. |
| **Zustand** | ^4 | Lightweight state management; simpler than Redux for this app's needs (global interview state). No boilerplate, easy devtools integration. |
| **Howler.js** | ^2 | Cross-browser audio library; handles playback states, volume, and errors better than native `<audio>`. Low-latency for "stream" simulation. |
| **Lucide React** | ^0.4 | Icon set for UI elements (e.g., mic, play); lightweight, customizable, and tree-shakable. |

Linting: ESLint + Prettier enforced via `npm run lint`.

## Usage Notes

- Enter your name and click "Start Interview" to begin.
- AI speaks a prompt (visual: "AI Speaking" with progress bar).
- Your turn: Timer counts down; speak into mic (visual: "You Speaking" with pulse). Transcript hidden.
- Repeats for 3 turns; ends with "Download Transcripts" button.
- Controls: Pause/Stop via buttons; keyboard: Tab to navigate, Space/Enter to toggle mic.

For deeper details on hooks (e.g., `useMicCapture`, `useTranscription`) and components, see [docs.md](./docs.md).

## Known Limitations and Future Improvements

### Limitations
- **STT Accuracy/Browser Support**: Web Speech API varies by browser (Chrome best; Safari limited). No offline mode.
- **Audio Simulation**: Local files don't mimic true streaming latency; real backend (e.g., WebSocket) needed for production.
- **Storage**: In-memory only; refreshes lose data (no IndexedDB for simplicity).
- **Accessibility**: Basic ARIA labels; screen reader testing incomplete.
- **Privacy**: If cloud STT enabled, audio streams to provider—user consent modal missing.
- **Edge Cases**: No handling for long responses (>1min) or background noise filtering.

### Future Improvements
- Integrate real WebSocket for AI audio streaming.
- Add cloud STT fallback (e.g., Deepgram) with opt-in and privacy notices.
- Persist transcripts via IndexedDB for resume sessions.
- Enhance UX: Avatar animations, sentiment analysis on transcripts.
- Testing: Add Jest/Cypress for e2e flows.

## AI Assistance

Used Copilot and Grok from xAI for initial boilerplate (e.g., Zustand store setup) and reference on Web Speech API edge cases. All code reviewed, modified, and owned by me. No proprietary snippets copied.

No external component libraries (like ShadCN) used either, all components written from scratch.

Used Copilot to write the outlined documentation for the project. 

## Optional Demo

 Watch the [Demo video](https://interviewerly.vercel.app/demo.mp4) for quick overview.

 Shows full flow—start, AI prompt playback, candidate recording/transcription (hidden), and transcript download.

## Contributing

- Follow existing conventions: TypeScript where possible, modular hooks/components.
- Run `npm run lint` before commits.
- Suggest improvements via PRs.

## License

MIT License. See [LICENSE](./LICENSE) for details.