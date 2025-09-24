import { useEffect, useRef, useState } from "react";
import { Howl } from "howler";
import { useInterviewStore } from "../store/interviewStore";

// Mocked audio stream using local file playback and chunked timing
export function useAudioStream() {
  const { setAiPlaying, pushTranscript, setTurn } = useInterviewStore();
  const [connecting, setConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const howlRef = useRef<Howl | null>(null);
  const audioIndex = useRef(0);

  const questions = [
    {
      text: "This is an AI powered mock interview for IAPPC, so tell me about yourself",
      file: "/line1.mp3",
    },
    {
      text: "Now can you tell us how comfortable are you with developing programs in react and tailwind",
      file: "/line2.mp3",
    },
    {
      text: "Ok great that is some great insight you look like an ideal candidate. we will be in touch",
      file: "/line3.mp3",
    },
  ];

  useEffect(() => {
    return () => {
      howlRef.current?.stop();
      howlRef.current = null;
    };
  }, []);

  const playNext = () => {
    const q = questions[audioIndex.current];
    if (!q) return;
    setConnecting(true);
    try {
      const h = new Howl({
        src: [q.file],
        html5: true,
        onend: () => {
          // push AI transcript entry (mocked text)
          pushTranscript({ speaker: "ai", text: q.text, audioDuration: 2000 });
          setAiPlaying(false);
          // Wait 2 seconds for candidate response simulated pause; switch turn
          setTimeout(() => {
            setTurn("candidate");
          }, 800);
        },
        onplay: () => {
          setConnecting(false);
          setAiPlaying(true);
        },
        onloaderror: (_id: number, err: any) => {
          setError(String(err));
        },
        onplayerror: (_id: number, err: any) => {
          setError(String(err));
        },
      });
      howlRef.current = h;
      h.play();
    } catch (err: any) {
      setError(err?.message || "Audio playback error");
    }
  };

  const startStream = () => {
    audioIndex.current = 0;
    playNext();
  };

  const resume = () => {
    if (howlRef.current && !howlRef.current.playing()) {
      howlRef.current.play();
      setAiPlaying(true);
    } else {
      playNext();
    }
  };

  const stop = () => {
    howlRef.current?.stop();
    setAiPlaying(false);
  };

  const nextQuestion = () => {
    audioIndex.current += 1;
    if (audioIndex.current < questions.length) playNext();
    else {
      // end interview
      setTimeout(() => {
        // mark ended by setting turn to none
        setTurn("none");
      }, 400);
    }
  };

  return { connecting, error, startStream, resume, stop, nextQuestion };
}
