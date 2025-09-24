import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Interviewerly | AI Interviews",
  description: "AI-powered mock interview platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Inline minimal global CSS to avoid importing external CSS (which triggers PostCSS/Tailwind in this environment) */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
          :root { --bg: #121212; --surface: #0f1720; --card: #0b1220; --fg: #e6eef6; --muted: #9aa6b2; }
          @media (prefers-color-scheme: light) { :root { --bg: #f3f4f6; --surface: #ffffff; --card: #ffffff; --fg: #0b1220; --muted: #6b7280; } }
          html,body,#__next { height:100%; }
          body {
            /* Site-wide azure depths gradient background */
            background: radial-gradient(125% 125% at 50% 10%, #010101 50%, #010133 100%);
            color: var(--fg);
            font-family: ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial;
          }
          button:focus,input:focus,[role="button"]:focus{ outline:2px solid rgba(0,120,212,0.9); outline-offset:2px }
          header{ display:flex; align-items:center; justify-content:space-between; padding:12px 20px; gap:12px }
          main{ padding:20px }
          @media (min-width:768px){ .grid{ display:grid; grid-template-columns:1fr 1fr; gap:24px } }
          section{ background:var(--card); border-radius:10px; padding:18px; box-shadow: 0 6px 18px rgba(2,6,23,0.6); }
          .card-title{ font-size:1.125rem; font-weight:600; margin-bottom:6px; color:var(--fg) }
          .muted{ color:var(--muted); font-size:0.95rem }
          .controls{ display:flex; align-items:center; gap:8px }
          .btn{ border:1px solid rgba(255,255,255,0.06); background:transparent; color:var(--fg); padding:8px 12px; border-radius:8px; cursor:pointer }
          .btn:hover{ filter:brightness(1.05) }
          .btn-primary{ background:rgb(7, 7, 128); color:white; border:none }
          .btn-danger{ background: #ef4444; color:white; border:none }
          .name-input{ padding:6px 8px; border-radius:6px; border:1px solid rgba(255,255,255,0.06); background:transparent; color:var(--fg) }
          .wave-mock{ height:64px; display:flex; align-items:center; justify-content:center; color:var(--muted) }
          @keyframes pulseSpeak { 0% { transform: scale(1); opacity: 1 } 50% { transform: scale(1.04); opacity: 0.9 } 100% { transform: scale(1); opacity: 1 } }
          .pulse-avatar { animation: pulseSpeak 1.2s ease-in-out infinite }
        `,
          }}
        />
        <div style={{ minHeight: "100vh", width: "100%", position: "relative" }}>
          <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
        </div>
      </body>
    </html>
  );
}
