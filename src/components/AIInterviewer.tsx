"use client";
import React from "react";
import { Bot, Wifi } from "lucide-react";
import { useInterviewStore } from "../store/interviewStore";

export default function AIInterviewer() {
  const { currentTurn, aiPlaying } = useInterviewStore();

  return (
    <section className="rounded-lg shadow p-6 flex flex-col gap-4 bg-[color:var(--card)]">
      <div className="flex items-center gap-4">
        <div
          className={`p-3 rounded-full bg-[color:var(--fg)] text-[color:var(--bg)] ${aiPlaying ? "pulse-avatar" : ""}`}
          aria-hidden
        >
          <Bot />
        </div>
        <div>
          <h2 className="text-lg font-semibold">AI Interviewer</h2>
          <div className="flex items-center gap-2 text-sm text-[color:var(--muted)]">
            <span
              className={`h-2 w-2 rounded-full ${
                currentTurn === "ai" && aiPlaying ? "bg-success" : "bg-muted"
              }`}
            />
            <span>
              {currentTurn === "ai" && aiPlaying ? "Speaking" : "Idle"}
            </span>
          </div>
        </div>
        <div className="ml-auto text-sm text-[color:var(--muted)] flex items-center gap-2">
          <Wifi size={16} /> <span>Audio</span>
        </div>
      </div>
    </section>
  );
}
