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
    setAiPlaying,
    setMicActive,
  } = useInterviewStore();
  const mic = useMicCapture();
  const stt = useTranscription();
  const audio = useAudioStream();
  const timersRef = useRef<number[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const endCandidateRef = useRef<() => Promise<void>>(() => Promise.resolve());
  const [running, setRunning] = useState(false);

  const questions = [
    "Tell me about yourself.",
    "Why are you interested in this role?",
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
    // initialize interview
    startInterview(name);
    setRunning(true);

    let turnIndex = 0; // 0..3

    const runTurn = () => {
      if (turnIndex >= 4) {
        // end
        clearAll();
        endInterview();
        onComplete?.();
        return;
      }

      const isAI = turnIndex % 2 === 0; // even: AI

      if (isAI) {
        // AI turn
        setTurn("ai");
        setAiPlaying(true);
        const q = questions[(turnIndex / 2) % questions.length];
        // push mocked AI transcript entry (kept for post-session)
        pushTranscript({ speaker: "ai", text: q, audioDuration: TURN_LENGTH });

        // play audio mock via audio stream helper
        audio.startStream();

        // schedule end of AI turn
        const id = window.setTimeout(() => {
          // stop audio on AI turn end
          audio.stop();
          turnIndex += 1;
          runTurn();
        }, TURN_LENGTH);
        timersRef.current.push(id);
      } else {
        // Candidate turn: start mic, STT and recording; wait for manual stop
        setTurn("candidate");
        setAiPlaying(false);
        // start mic and STT
        mic.start();
        if (stt.supported) stt.start();
        // start MediaRecorder recording if available
        try {
          mic.startRecording();
        } catch (e) {
          /* no-op */
        }

        // provide an endCandidate handler that will be invoked by UI
        endCandidateRef.current = async () => {
          try {
            // stop transcription
            try {
              stt.stop();
            } catch (e) {}
            // stop recording and obtain blob/url
            const rec = await mic.stopRecording();
            // stop mic entirely
            try {
              mic.stop();
            } catch (e) {}

            let duration = 0;
            if (rec && rec.blob && rec.url) {
              // compute duration by loading audio metadata
              try {
                const aud = new Audio(rec.url);
                await new Promise((res) => {
                  aud.onloadedmetadata = res;
                });
                duration = Math.round((aud.duration || 0) * 1000);
              } catch (e) {
                duration = 0;
              }
              // push a transcript entry linking the audio blob
              pushTranscript({
                speaker: "candidate",
                text: "",
                audioDuration: duration,
                audioUrl: rec.url,
              });
            } else {
              // no recorder data; push a marker transcript
              pushTranscript({
                speaker: "candidate",
                text: "[recording unavailable]",
                audioDuration: 0,
              });
            }
          } finally {
            // advance to next turn (AI)
            turnIndex += 1;
            runTurn();
          }
        };
      }
    };

    // start the sequence
    runTurn();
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
