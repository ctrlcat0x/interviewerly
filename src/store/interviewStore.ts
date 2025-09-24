import { create } from "zustand";

export type Turn = "ai" | "candidate" | "none";

export type TranscriptEntry = {
  turn: number;
  speaker: "ai" | "candidate";
  text: string;
  audioDuration?: number; // ms for AI chunks
  audioUrl?: string;
  timestamp: string; // ISO
};

type InterviewState = {
  isActive: boolean;
  currentTurn: Turn;
  turnIndex: number;
  transcripts: TranscriptEntry[];
  turnStart?: number | null;
  turnDuration?: number | null;
  aiPlaying: boolean;
  micActive: boolean;
  candidateName: string;
  startInterview: (name: string) => void;
  endInterview: () => void;
  pushTranscript: (
    entry: Omit<TranscriptEntry, "turn" | "timestamp" | "turn"> & {
      speaker: "ai" | "candidate";
      text: string;
      audioDuration?: number;
    }
  ) => void;
  setTurn: (t: Turn) => void;
  setTurnTimed: (t: Turn, duration?: number) => void;
  setAiPlaying: (v: boolean) => void;
  setMicActive: (v: boolean) => void;
};

export const useInterviewStore = create<InterviewState>(
  (set: any, get: any) => ({
    isActive: false,
    currentTurn: "none",
    turnIndex: 0,
    transcripts: [],
    aiPlaying: false,
    micActive: false,
    candidateName: "",
    turnStart: null,
    turnDuration: null,
    startInterview: (name: string) =>
      set(() => ({
        isActive: true,
        candidateName: name,
        turnIndex: 0,
        currentTurn: "ai",
      })),
    endInterview: () =>
      set(() => ({
        isActive: false,
        currentTurn: "none",
        aiPlaying: false,
        micActive: false,
      })),
    pushTranscript: (entry: {
      speaker: "ai" | "candidate";
      text: string;
      audioDuration?: number;
      audioUrl?: string;
    }) =>
      set((state: any) => {
        const nextTurn = state.turnIndex + 1;
        const now = new Date().toISOString();
        const full: TranscriptEntry = {
          turn: nextTurn,
          speaker: entry.speaker,
          text: entry.text,
          audioDuration: entry.audioDuration,
          audioUrl: entry.audioUrl,
          timestamp: now,
        };
        return {
          transcripts: [...state.transcripts, full],
          turnIndex: nextTurn,
        };
      }),
    setTurn: (t: Turn) => set(() => ({ currentTurn: t })),
    setTurnTimed: (t: Turn, duration?: number) =>
      set(() => ({
        currentTurn: t,
        turnStart: Date.now(),
        turnDuration: duration ?? null,
      })),
    setAiPlaying: (v: boolean) => set(() => ({ aiPlaying: v })),
    setMicActive: (v: boolean) => set(() => ({ micActive: v })),
  })
);
