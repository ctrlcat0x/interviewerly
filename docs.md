# Internal docs

This document explains core pieces of the codebase: state, hooks, and component interactions.

## State store: `src/store/interviewStore.ts`

- Backed by Zustand; centralizes interview state.
- Key fields:
  - `currentTurn`: "ai" | "candidate" | "none"
  - `turnIndex`: increments each transcript line
  - `transcripts`: array of `{ speaker, text, audioDuration?, audioUrl?, timestamp }`
  - `turnStart`, `turnDuration`: timing helpers for candidate countdown
  - `aiPlaying`, `micActive`: UI toggles for animations/indicators
  - `candidateName`
- Key actions:
  - `startInterview(name)` / `endInterview()`
  - `pushTranscript(entry)`
  - `setTurn(t)` / `setTurnTimed(t, duration)`
  - `setAiPlaying(bool)` / `setMicActive(bool)`

Notes:
- `endInterview` revokes any `blob:` object URLs from candidate recordings to avoid memory leaks.

## Hooks

### `useAudioStream.ts`
Simulates the AI audio using local files in `public/` and Howler. Responsibilities:
- Play `line1.mp3`, `line2.mp3`, `line3.mp3` sequentially
- Toggle `aiPlaying` while audio is playing
- Push an AI transcript entry for each finished prompt
- Switch turn to `candidate` after a short delay

Error handling: captures `onloaderror`/`onplayerror` from Howler and stores error locally in the hook.

### `useMicCapture.ts`
Wraps `MediaRecorder`/`getUserMedia` to capture the candidate’s microphone.
- `start()`, `stop()`, `startRecording()`, `stopRecording()`
- Exposes a `blob` and `url` for the recorded audio

### `useTranscription.ts`
Wraps the Web Speech API (`SpeechRecognition`) where available.
- `start()` / `stop()`
- Emits interim/final text; the app stores only final lines in the transcript
- `supported` flag guards feature availability

### `useInterviewFlow.ts`
Coordinates the full deterministic flow:
1. AI speaks (line 1) → `aiPlaying` true
2. Candidate speaks for a timed window (`setTurnTimed("candidate", 10000)`) with mic + STT
3. AI speaks (line 2)
4. Candidate speaks again
5. AI speaks (line 3) → end interview

This file also:
- Computes durations from recorded audio metadata
- Pushes transcript entries
- Cleans up timers, media, and flags in `clearAll()`

## Components

### `AIInterviewer.tsx`
- Shows AI avatar with ring ripple when `aiPlaying` is true
- Displays an audio connection label and a corner mic while speaking
- Large and compact layouts share the same behaviors

### `CandidateView.tsx`
- Shows candidate avatar with ring ripple when it’s the candidate’s turn
- Displays a corner mic while recording
- Inline countdown circle next to the status when timed turn is active

### `InterviewLayout.tsx`
- Page scaffold: header, two side-by-side panels, and footer
- Uses `Controls` in the header for starting/ending the session

## Visual system

- Tailwind v4 base plus custom CSS in `app/globals.css` and `app/panel-styles.css`.
- Ripple effect: `@keyframes ripple-ring` expands three concentric borders with staggered delays.
- Corner mic: inline styles applied directly in the components.

## Audio assets

- `public/line1.mp3`, `public/line2.mp3`, `public/line3.mp3` are the AI prompts. Replace as needed.

## Extension ideas

- Replace local audio prompts with a streaming TTS/WebSocket backend
- Persist transcripts to a backend and surface analytics
- Add multi-question configuration with a UI to author prompts
- Theming controls for accent and background colors
