import React from "react";
import AIInterviewer from "./AIInterviewer";
import CandidateView from "./CandidateView";
import Controls from "./Controls";

export default function InterviewLayout() {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--bg)" }}
    >
      <header
        className="flex items-center justify-between px-6 py-3"
        style={{ backgroundColor: "var(--surface)" }}
      >
        <h1 className="text-xl font-semibold" style={{ color: "var(--fg)" }}>
          Interviewerly
        </h1>
        <Controls />
      </header>

      <main className="flex-1 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AIInterviewer />
          <CandidateView />
        </div>
      </main>
    </div>
  );
}
