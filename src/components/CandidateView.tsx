"use client";
import React from "react";
import { User, Mic } from "lucide-react";
import { useInterviewStore } from "../store/interviewStore";

export default function CandidateView() {
  const { candidateName, micActive, currentTurn } = useInterviewStore();
  const { turnStart } = useInterviewStore();

  const [now, setNow] = React.useState(Date.now());
  React.useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      className="rounded-lg shadow p-6 flex flex-col gap-4 bg-[color:var(--card)]"
      aria-label="Candidate panel"
    >
      <div className="flex items-center gap-4">
        <div
          className={`p-3 rounded-full bg-[color:var(--fg)] text-[color:var(--bg)] ${micActive ? "pulse-avatar" : ""}`}
          aria-hidden
        >
          <User />
        </div>
        <div>
          <h2 className="text-lg font-semibold">
            {candidateName || "Candidate"}
          </h2>
          <div className="flex items-center gap-2 text-sm text-[color:var(--muted)]">
            <span
              className={`h-2 w-2 rounded-full ${
                micActive ? "bg-success" : "bg-danger"
              }`}
            />
            <span>{micActive ? "Mic active" : "Mic muted"}</span>
          </div>
        </div>
        <div className="ml-auto text-sm text-[color:var(--muted)] flex items-center gap-2">
          <Mic size={16} />{" "}
          <div>
            <div style={{ fontWeight: 600 }}>
              {currentTurn === "candidate"
                ? "Your Turn"
                : currentTurn === "ai"
                  ? "AI Speaking"
                  : "Waiting"}
            </div>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>
              {turnStart
                ? `${Math.max(0, Math.floor((now - (turnStart || 0)) / 1000))}s elapsed`
                : ""}
            </div>
          </div>
        </div>
      </div>

      <div className="h-24 rounded-md bg-[linear-gradient(90deg,var(--card),var(--surface))] flex items-center justify-center">
        <div className={`wave-mock ${micActive ? "pulse-avatar" : ""}`}>
          Your mic activity will show here
        </div>
      </div>

      {/* Simple progress bar / timer */}
      <div
        aria-hidden
        style={{
          height: 8,
          background: "rgba(255,255,255,0.04)",
          borderRadius: 4,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: turnStart
              ? `${Math.min(100, Math.floor((now - turnStart) / 1000) * 10)}%`
              : "0%",
            background: "linear-gradient(90deg,var(--accent),var(--fg))",
            transition: "width 300ms ease",
          }}
        />
      </div>

      <div className="text-sm text-[color:var(--muted)]">
        We record audio locally and transcribe in the background for
        post-session download.
      </div>
    </section>
  );
}
