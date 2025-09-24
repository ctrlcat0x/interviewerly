import { useRef, useState } from "react";
import { useInterviewStore } from "../store/interviewStore";
import { useMicCapture } from "./useMicCapture";
import { useTranscription } from "./useTranscription";
import { useAudioStream } from "./useAudioStream";

// simple mocked AI turn length (used when playing local audio)
const TURN_LENGTH = 10000;

export function useInterviewFlow() {
  const {
    startInterview,
    endInterview,
    pushTranscript,
    setTurn,
    setTurnTimed,
    setAiPlaying,
    setMicActive,
  } = useInterviewStore();
  const mic = useMicCapture();
  const stt = useTranscription();
  const audio = useAudioStream();
  const timersRef = useRef<number[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(
    null as HTMLAudioElement | null
  );
  const endCandidateRef = useRef<() => Promise<void>>(() => Promise.resolve());
  const [running, setRunning] = useState(false);

  const questions = [
    "This is an AI powered mock interview for iappc, so tell me about yourself",
    "now can you tell us how comfortable are you with developing programs in react and tailwind",
    "ok great that is some great insight you look like an ideal candidate. we will be in touch",
  ];

  function clearAll() {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    if (audioRef.current) {
      try {
        audioRef.current.pause();
        audioRef.current.src = "";
      } catch (e) {}
      audioRef.current = null;
    }
    try {
      stt.stop();
    } catch (e) {}
    try {
      mic.stop();
    } catch (e) {}
    setAiPlaying(false);
    setMicActive(false);
    setRunning(false);
  }

  const startFlow = (name: string, onComplete?: () => void) => {
    // simplified deterministic flow: AI line1 -> candidate 10s -> AI line2 -> end
    (async () => {
      startInterview(name);
      setRunning(true);

      // --- AI line 1 ---
      setTurn("ai");
      setAiPlaying(true);
      const q1 = questions[0];
      pushTranscript({ speaker: "ai", text: q1, audioDuration: TURN_LENGTH });
      try {
        await new Promise<void>((resolve) => {
          const a1 = new Audio("/line1.mp3");
          audioRef.current = a1;
          a1.onended = () => resolve();
          a1.onerror = () => resolve();
          a1.play().catch(() => resolve());
        });
      } finally {
        setAiPlaying(false);
        if (audioRef.current) {
          try {
            (audioRef.current as any).pause();
            (audioRef.current as any).src = "";
          } catch (e) {}
          audioRef.current = null;
        }
      }

      // --- Candidate 10s ---
      setTurn("candidate");
      setAiPlaying(false);
      setMicActive(true);
      try {
        setTurnTimed("candidate", 10000);
      } catch (e) {}
      mic.start();
      if (stt.supported) stt.start();
      try {
        mic.startRecording();
      } catch (e) {}

      const finishCandidate = async () => {
        try {
          stt.stop();
        } catch (e) {}
        let rec: any = undefined;
        try {
          rec = await Promise.race([
            mic.stopRecording(),
            new Promise((res) => setTimeout(() => res(undefined), 2000)),
          ]);
        } catch (e) {
          rec = undefined;
        }
        try {
          mic.stop();
        } catch (e) {}
        setMicActive(false);

        let duration = 0;
        if (rec && rec.blob && rec.url) {
          try {
            const aud = new Audio(rec.url);
            await new Promise((res) => {
              aud.onloadedmetadata = res;
            });
            duration = Math.round((aud.duration || 0) * 1000);
          } catch (e) {
            duration = 0;
          }
          pushTranscript({
            speaker: "candidate",
            text: "",
            audioDuration: duration,
            audioUrl: rec.url,
          });
        } else {
          pushTranscript({
            speaker: "candidate",
            text: "=========================================================================================",
            audioDuration: 0,
          });
        }
      };

      await new Promise((res) => {
        const id = window.setTimeout(async () => {
          try {
            await finishCandidate();
          } catch (e) {}
          res(undefined);
        }, 10000);
        timersRef.current.push(id);
      });

      // --- AI line 2 ---
      setTurn("ai");
      setAiPlaying(true);
      const q2 = questions[1];
      pushTranscript({ speaker: "ai", text: q2, audioDuration: TURN_LENGTH });
      try {
        await new Promise<void>((resolve) => {
          const a2 = new Audio("/line2.mp3");
          audioRef.current = a2;
          a2.onended = () => resolve();
          a2.onerror = () => resolve();
          a2.play().catch(() => resolve());
        });
      } finally {
        setAiPlaying(false);
        if (audioRef.current) {
          try {
            (audioRef.current as any).pause();
            (audioRef.current as any).src = "";
          } catch (e) {}
          audioRef.current = null;
        }
      }

      // --- Candidate 10s ---
      setTurn("candidate");
      setAiPlaying(false);
      setMicActive(true);
      try {
        setTurnTimed("candidate", 10000);
      } catch (e) {}
      mic.start();
      if (stt.supported) stt.start();
      try {
        mic.startRecording();
      } catch (e) {}

      const finishCandidate2 = async () => {
        try {
          stt.stop();
        } catch (e) {}
        let rec: any = undefined;
        try {
          rec = await Promise.race([
            mic.stopRecording(),
            new Promise((res) => setTimeout(() => res(undefined), 2000)),
          ]);
        } catch (e) {
          rec = undefined;
        }
        try {
          mic.stop();
        } catch (e) {}
        setMicActive(false);

        let duration = 0;
        if (rec && rec.blob && rec.url) {
          try {
            const aud = new Audio(rec.url);
            await new Promise((res) => {
              aud.onloadedmetadata = res;
            });
            duration = Math.round((aud.duration || 0) * 1000);
          } catch (e) {
            duration = 0;
          }
          pushTranscript({
            speaker: "candidate",
            text: "",
            audioDuration: duration,
            audioUrl: rec.url,
          });
        } else {
          pushTranscript({
            speaker: "candidate",
            text: "=========================================================================================",
            audioDuration: 0,
          });
        }
      };

      await new Promise((res) => {
        const id = window.setTimeout(async () => {
          try {
            await finishCandidate2();
          } catch (e) {}
          res(undefined);
        }, 10000);
        timersRef.current.push(id);
      });

      // --- AI line 3 ---
      setTurn("ai");
      setAiPlaying(true);
      const q3 = questions[2];
      pushTranscript({ speaker: "ai", text: q3, audioDuration: TURN_LENGTH });
      try {
        await new Promise<void>((resolve) => {
          const a3 = new Audio("/line3.mp3");
          audioRef.current = a3;
          a3.onended = () => resolve();
          a3.onerror = () => resolve();
          a3.play().catch(() => resolve());
        });
      } finally {
        setAiPlaying(false);
        if (audioRef.current) {
          try {
            (audioRef.current as any).pause();
            (audioRef.current as any).src = "";
          } catch (e) {}
          audioRef.current = null;
        }
      }

      // End
      clearAll();
      endInterview();
      onComplete?.();
      setRunning(false);
    })();
  };

  const endCandidateTurn = async () => {
    return endCandidateRef.current();
  };

  const stopFlow = () => {
    clearAll();
    endInterview();
  };

  return { startFlow, stopFlow, endCandidateTurn, running };
}
