import { useEffect, useRef, useState } from "react";
import { useInterviewStore } from "../store/interviewStore";

type WebSpeech = typeof window & {
  webkitSpeechRecognition?: any;
  SpeechRecognition?: any;
};

export function useTranscription() {
  const { pushTranscript } = useInterviewStore();
  const recognitionRef = useRef<any>(null);
  const [supported, setSupported] = useState(true);
  const [listening, setListening] = useState(false);

  useEffect(() => {
    const win = window as WebSpeech;
    const Rec: any = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!Rec) {
      setSupported(false);
      return;
    }
    const r = new Rec();
    r.continuous = true;
    r.interimResults = true;
    r.lang = "en-US";
    recognitionRef.current = r;
  }, []);

  const start = () => {
    if (!recognitionRef.current) return;
    try {
      recognitionRef.current.onresult = (ev: any) => {
        let interim = "";
        let final = "";
        for (let i = ev.resultIndex; i < ev.results.length; i++) {
          const res = ev.results[i];
          if (res.isFinal) final += res[0].transcript;
          else interim += res[0].transcript;
        }
        if (final.trim()) {
          // push final to store
          pushTranscript({
            speaker: "candidate",
            text: final,
            audioDuration: 0,
          });
        }
      };
      recognitionRef.current.onerror = (e: any) => {
        console.warn("STT error", e);
      };
      recognitionRef.current.start();
      setListening(true);
    } catch (err) {
      console.warn(err);
    }
  };

  const stop = () => {
    try {
      recognitionRef.current?.stop();
    } catch (err) {
      /* no-op */
    }
    setListening(false);
  };

  return { supported, start, stop, listening };
}
