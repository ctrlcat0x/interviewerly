"use client";
import React, { useState, useEffect } from "react";
import { Play, Pause, Download } from "lucide-react";
import { useAudioStream } from "../hooks/useAudioStream";
import { useInterviewFlow } from "../hooks/useInterviewFlow";
import { useInterviewStore } from "../store/interviewStore";
import TranscriptDownloader from "./TranscriptDownloader";
import toast, { Toaster } from "react-hot-toast";

export default function Controls() {
  const { startStream, resume, stop, nextQuestion } = useAudioStream();
  const { startFlow, stopFlow, running, endCandidateTurn } = useInterviewFlow();
  const {
    isActive,
    startInterview,
    endInterview,
    currentTurn,
    transcripts,
    setTurn,
  } = useInterviewStore();
  const [name, setName] = useState("");
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    if (currentTurn === "none" && isActive) {
      // end
      endInterview();
      setEnded(true);
    }
  }, [currentTurn]);

  // space toggles pause/play
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        if (isActive) {
          stop();
        } else {
          resume();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isActive]);

  const handleStart = () => {
    if (!name.trim()) return toast.error("Please enter your name");
    toast.success("Interview started");
    startFlow(name.trim(), () => {
      toast.success("Interview complete");
      setEnded(true);
    });
  };

  const handleEnd = () => {
    stopFlow();
    setEnded(true);
  };

  return (
    <div className="flex items-center gap-3">
      <Toaster />
      {!isActive && !ended && (
        <div className="controls">
          <input
            aria-label="Your name"
            className="name-input"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button
            onClick={handleStart}
            className="btn btn-primary"
            aria-label="Start Interview"
          >
            <Play size={16} /> Start
          </button>
        </div>
      )}

      {isActive && (
        <>
          <button onClick={() => stop()} className="btn" aria-label="Pause AI">
            <Pause size={16} />
          </button>
          <button
            onClick={() => resume()}
            className="btn"
            aria-label="Resume AI"
          >
            <Play size={16} />
          </button>
          {/* If it's candidate turn, show Stop Answer control */}
          {currentTurn === "candidate" && (
            <button
              onClick={() => endCandidateTurn()}
              className="btn btn-primary"
              aria-label="Stop Answer"
            >
              Stop Answer
            </button>
          )}
          <button
            onClick={handleEnd}
            className="btn btn-danger"
            aria-label="End Session"
          >
            End
          </button>
        </>
      )}

      {ended && <TranscriptDownloader />}
    </div>
  );
}
