"use client";

import React from "react";
import AIInterviewer from "./AIInterviewer";
import { CandidateView } from "./CandidateView";
import Controls from "./Controls";

export default function InterviewLayout() {

  return (
    <div
      className="flex flex-col bg-dark-900 text-white"
      style={{
        minHeight: "100vh",
        paddingTop: "2rem",
        paddingInline: "10vw",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <header
        className="flex items-center p-6"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "relative",
        }}
      >
        {/* Left: Logo */}
        <div
          style={{
            fontFamily: "sans-serif",
            fontSize: 24,
            display: "flex",
            alignItems: "center",
            gap: 12,
            flex: "0 0 auto",
            minWidth: 0,
          }}
        >
          <img
            src="/logo.png"
            alt="IAPPC"
            style={{
              width: 24,
              height: 24,
              filter: "invert(1)",
              flexShrink: 0,
            }}
          />
          <span>Interviewerly</span>
        </div>

        {/* Center: Pill */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            border: "2px solid rgba(59, 130, 246, 0.2)",
            padding: "6px 10px",
            borderRadius: 10,
            opacity: 0.9,
            background: "rgba(59,130,246,0.07)",
            fontWeight: 500,
            fontSize: 16,
            whiteSpace: "nowrap",
            pointerEvents: "none",
            zIndex: 1,
          }}
        >
          AI Powered Mock Interview for IAPPC
        </div>

        {/* Right: Controls */}
        <div
          style={{
            display: "flex",
            gap: 12,
            alignItems: "center",
            flex: "0 0 auto",
            minWidth: 0,
          }}
        >
          <Controls />
        </div>
      </header>

      <main className="flex-1 p-8 flex flex-col">
        <div
          style={{
            padding: 48,
            marginBottom: "5rem",
            marginTop: "5rem",
            flex: 1,
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" >
            <div
              style={{
                padding: 20,
                background: "rgba(59, 130, 246, 0.06)", // blue-500 with low opacity
                borderRadius: 18,
                border: "2px solid rgba(59, 130, 246, 0.2)", // solid blue border
              }}
            >
              <div
                style={{
                  background: "",
                  padding: 24,
                  height: 300,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  borderRadius: 14,
                }}
              >
                <AIInterviewer large />
              </div>
            </div>

            <div
              style={{
                padding: 20,
                background: "rgba(16, 185, 129, 0.06)",
                borderRadius: 18,
                border: "2px solid rgba(16, 185, 129, 0.2)", // solid red border
              }}
            >
              <div
                style={{
                  padding: 24,
                  height: 300,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  borderRadius: 14,
                }}
              >
                <CandidateView large />
              </div>

              {/* Controls removed from under user box per request */}
            </div>
          </div>
        </div>

        <footer
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "10rem",
            paddingLeft: "30rem",
          }}
        >
          <div style={{ opacity: 0.5, fontStyle: "italic" }}>
            This is an AI assisted mock interview, transcript will be available
            after it ends.
          </div>
        </footer>
      </main>
    </div>
  );
}
