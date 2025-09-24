"use client";
import React from "react";
import { Bot, Wifi, Mic } from "lucide-react";
import { useInterviewStore } from "../store/interviewStore";

type Props = { large?: boolean };

export default function AIInterviewer({ large }: Props) {
  const { currentTurn, aiPlaying } = useInterviewStore();

  if (large) {
    // large centered avatar representation for the wireframe panel
    return (
      <div >
        <div
          aria-hidden
          role="img"
          className="ai-panel"
         
         
        >
          <div className={`ring-wrap ring-ai ${aiPlaying ? "ring-active" : ""}`}>
            <div
              style={{
                width: 100,
                height: 100,
                borderRadius: 50,
                background: "rgba(59, 130, 246, 0.06)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontWeight: 700,
              }}
              className={`ai-avatar ${aiPlaying ? "pulse-avatar ai" : ""}`}
            >
              <div>AI</div>
            </div>
            <span className="ring r1" />
            <span className="ring r2" />
            <span className="ring r3" />
          </div>
          <div
            style={{ marginTop: 12 }}
            className={currentTurn === "ai" ? "ai-state" : ""}
          >
            AI Interviewer
          </div>
        </div>
        {aiPlaying && (
          <div
            aria-hidden
            style={{
              position: "absolute",
              right: 10,
              bottom: 10,
              width: 36,
              height: 36,
              borderRadius: 9999,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(0,0,0,0.45)",
              backdropFilter: "blur(4px)",
              border: "1px solid rgba(255,255,255,0.15)",
              color: "#93c5fd",
              boxShadow:
                "0 0 0 4px rgba(147,197,253,0.12), 0 8px 20px rgba(0,0,0,0.35)",
            }}
          >
            <Mic size={18} />
          </div>
        )}
      </div>
    );
  }

  return (
    <section className="rounded-lg shadow p-6 flex flex-col gap-4 bg-[color:var(--card)] ai-panel">
      <div className="flex items-center gap-4">
        <div className={`ring-wrap ring-ai ${aiPlaying ? "ring-active" : ""}`} aria-hidden>
          <div
            className={`p-3 rounded-full bg-[color:var(--fg)] text-[color:var(--bg)] ai-avatar ${aiPlaying ? "pulse-avatar ai" : ""}`}
          >
            <Bot />
          </div>
          <span className="ring r1" />
          <span className="ring r2" />
          <span className="ring r3" />
        </div>
        <div>
          <h2 className={`text-xl ${currentTurn === "ai" ? "ai-state" : ""}`}>
            AI Interviewer
          </h2>
          <div className="flex items-center gap-2 text-sm text-[color:var(--muted)]">
            <span
              className={`h-2 w-2 rounded-full ${currentTurn === "ai" && aiPlaying ? "bg-success" : "bg-muted"}`}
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
      {aiPlaying && (
        <div
          aria-hidden
          style={{
            position: "absolute",
            right: 10,
            bottom: 10,
            width: 36,
            height: 36,
            borderRadius: 9999,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(0,0,0,0.45)",
            backdropFilter: "blur(4px)",
            border: "1px solid rgba(255,255,255,0.15)",
            color: "#93c5fd",
            boxShadow:
              "0 0 0 4px rgba(147,197,253,0.12), 0 8px 20px rgba(0,0,0,0.35)",
          }}
        >
          <Mic size={18} />
        </div>
      )}
    </section>
  );
}
