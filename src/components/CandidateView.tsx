"use client";
import React, { useEffect, useState } from "react";
import { Mic } from "lucide-react";
import { useInterviewStore } from "../store/interviewStore";

export const CandidateView: React.FC<{ large?: boolean }> = ({ large }) => {
  const { candidateName, currentTurn, transcripts, turnStart, turnDuration } =
    useInterviewStore();

  const isCandidateTurn = currentTurn === "candidate";

  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!isCandidateTurn) return;
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 200);
    return () => clearInterval(t);
  }, [isCandidateTurn]);

  let remainingSec: number | null = null;
  let progress = 0;
  if (isCandidateTurn && turnStart && turnDuration) {
    const elapsed = Math.max(0, now - turnStart);
    const remainingMs = Math.max(0, turnDuration - elapsed);
    remainingSec = Math.ceil(remainingMs / 1000);
    progress = Math.min(1, elapsed / turnDuration);
  }

  const CIRC_R = 45;
  const CIRC_C = Math.PI * 2 * CIRC_R;

  if (large) {
    return (
      <div
      >
        <div
          aria-hidden
          role="img"
          className="user-panel"
          style={{ textAlign: "center" }}
        >
          <div className={`ring-wrap ring-user ${isCandidateTurn ? "ring-active" : ""}`}>
            <div
              style={{
                width: 100,
                height: 100,
                borderRadius: 50,
                background: "rgba(16, 185, 129, 0.06)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontWeight: 700,
              }}
              className={`candidate-avatar ${isCandidateTurn ? "pulse-avatar user" : ""}`}
            >
              <div>
                {candidateName ? candidateName.charAt(0).toUpperCase() : "C"}
              </div>
            </div>
            <span className="ring r1" />
            <span className="ring r2" />
            <span className="ring r3" />
          </div>
          <div
            style={{ marginTop: 12 }}
            className={currentTurn === "candidate" ? "user-state" : ""}
          >
            {candidateName || "Candidate"}
          </div>
        </div>
        {isCandidateTurn && (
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
              color: "#86efac",
              boxShadow:
                "0 0 0 4px rgba(134,239,172,0.12), 0 8px 20px rgba(0,0,0,0.35)",
            }}
          >
            <Mic size={18} />
          </div>
        )}
      </div>
    );
  }

  return (
    <section className="rounded-lg shadow p-6 flex flex-col gap-4 bg-[color:var(--card)] user-panel">
      <div className="flex items-center gap-4">
        <div className={`ring-wrap ring-user ${isCandidateTurn ? "ring-active" : ""}`} aria-hidden>
          <div
            className={`p-3 rounded-full bg-[color:var(--fg)] text-[color:var(--bg)] candidate-avatar ${isCandidateTurn ? "pulse-avatar user" : ""}`}
            style={{ fontSize: "1.25rem", fontWeight: 600 }}
          >
            {candidateName ? candidateName.charAt(0).toUpperCase() : "C"}
          </div>
          <span className="ring r1" />
          <span className="ring r2" />
          <span className="ring r3" />
        </div>
        <div>
          <h2
            className={`text-xl font-semibold ${currentTurn === "candidate" ? "user-state" : ""}`}
          >
            {candidateName || "Candidate"}
          </h2>
          <div className="flex items-center gap-2 text-sm text-[color:var(--muted)]">
            <span
              className={`h-2 w-2 rounded-full ${isCandidateTurn ? "bg-success" : "bg-muted"}`}
            />
            <span>
              {isCandidateTurn ? (
                <span className="flex items-center gap-1">
                  Recording {remainingSec !== null && `(${remainingSec}s)`}
                  {isCandidateTurn && turnStart && turnDuration && (
                    <svg
                      className="countdown-inline"
                      viewBox="0 0 100 100"
                      width="16"
                      height="16"
                    >
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="rgba(255,255,255,0.06)"
                        strokeWidth="8"
                      />
                      <circle
                        className="progress"
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={CIRC_C}
                        strokeDashoffset={Math.max(0, (1 - progress) * CIRC_C)}
                      />
                    </svg>
                  )}
                </span>
              ) : (
                "Idle"
              )}
            </span>
          </div>
        </div>
      </div>
      {isCandidateTurn && (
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
            color: "#86efac",
            boxShadow:
              "0 0 0 4px rgba(134,239,172,0.12), 0 8px 20px rgba(0,0,0,0.35)",
          }}
        >
          <Mic size={18} />
        </div>
      )}
    </section>
  );
};
