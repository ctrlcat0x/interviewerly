import { useEffect, useRef, useState } from "react";
import { useInterviewStore } from "../store/interviewStore";

export function useMicCapture() {
  const { setMicActive } = useInterviewStore();
  const mediaRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [error, setError] = useState<string | null>(null);

  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRef.current = stream;
      setMicActive(true);
      // prepare recorder
      try {
        const mr = new MediaRecorder(stream);
        recorderRef.current = mr;
        chunksRef.current = [];
        mr.ondataavailable = (e) => {
          if (e.data && e.data.size) chunksRef.current.push(e.data);
        };
      } catch (e: any) {
        // older browsers may not support MediaRecorder
      }
    } catch (err: any) {
      setError(err?.message || "Microphone access error");
      setMicActive(false);
    }
  };

  const stop = () => {
    mediaRef.current?.getTracks().forEach((t) => t.stop());
    mediaRef.current = null;
    setMicActive(false);
  };

  const startRecording = () => {
    if (!recorderRef.current) return;
    chunksRef.current = [];
    recorderRef.current.start();
  };

  const stopRecording = async (): Promise<{ blob?: Blob; url?: string }> => {
    return new Promise((resolve) => {
      const mr = recorderRef.current;
      if (!mr) return resolve({});
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        const url = URL.createObjectURL(blob);
        resolve({ blob, url });
      };
      try {
        mr.stop();
      } catch (e) {
        resolve({});
      }
    });
  };

  useEffect(() => {
    return () => stop();
  }, []);

  return {
    start,
    stop,
    error,
    isActive: mediaRef.current != null,
    startRecording,
    stopRecording,
  };
}
