"use client";
import React, { useState, useEffect } from "react";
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
    endInterview,
    currentTurn,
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
            Start Interview
          </button>
        </div>
      )}

      {isActive && (
        <>
          <button
            onClick={() => handleEnd()}
            className="btn btn-danger"
            aria-label="End Session"
          >
            End Now
          </button>
        </>
      )}

      {ended && <TranscriptDownloader />}
    </div>
  );
}
