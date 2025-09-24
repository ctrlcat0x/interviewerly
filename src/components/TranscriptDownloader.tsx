import React from "react";
import { useInterviewStore } from "../store/interviewStore";

function download(filename: string, data: Blob) {
  const url = URL.createObjectURL(data);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export default function TranscriptDownloader() {
  const { transcripts } = useInterviewStore();

  const handleDownload = () => {
    const json = JSON.stringify(transcripts, null, 2);
    download(
      "interviewerly-transcript.json",
      new Blob([json], { type: "application/json" })
    );

    const txt = transcripts
      .map((t: any) => `${t.turn}. [${t.speaker}] ${t.timestamp}\n${t.text}\n`)
      .join("\n");
    download(
      "interviewerly-transcript.txt",
      new Blob([txt], { type: "text/plain" })
    );
  };

  return (
    <button
      onClick={handleDownload}
      className="btn btn-primary"
      aria-label="Download transcripts"
    >
      Download Transcripts
    </button>
  );
}
