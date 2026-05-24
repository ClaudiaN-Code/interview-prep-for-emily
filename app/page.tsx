"use client";

import { useState, useCallback } from "react";
import questions from "./questions.json";

type Question = {
  id: number;
  question: string;
  tip: string;
  category: string;
};

const categoryLabel: Record<string, string> = {
  "transition-story": "Your Story",
  strengths: "Strengths",
  leadership: "Leadership",
  failure: "Growth",
  motivation: "Motivation",
  "culture-fit": "Culture Fit",
};

export default function Home() {
  const [current, setCurrent] = useState<Question | null>(null);
  const [visible, setVisible] = useState(false);
  const [rainbowKey, setRainbowKey] = useState(0);
  const [showRainbow, setShowRainbow] = useState(false);

  const getQuestion = useCallback(() => {
    const pool = current
      ? questions.filter((q) => q.id !== current.id)
      : questions;
    const next = pool[Math.floor(Math.random() * pool.length)] as Question;
    setVisible(false);
    setShowRainbow(false);
    setTimeout(() => {
      setCurrent(next);
      setVisible(true);
      setRainbowKey((k) => k + 1);
      setShowRainbow(true);
      setTimeout(() => setShowRainbow(false), 900);
    }, 80);
  }, [current]);

  return (
    <main className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center px-4 py-16 font-sans overflow-hidden">

      <style>{`
        @keyframes rainbowFly {
          0%   { transform: translate(0, 0) scale(0.5); opacity: 0; }
          15%  { opacity: 1; transform: translate(8vw, -8vh) scale(1.2); }
          85%  { opacity: 0.8; transform: translate(70vw, -70vh) scale(1.6); }
          100% { opacity: 0; transform: translate(80vw, -80vh) scale(1.8); }
        }
        .rainbow-fly {
          position: fixed;
          bottom: 10vh;
          left: 5vw;
          font-size: 3.5rem;
          pointer-events: none;
          animation: rainbowFly 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
          z-index: 100;
        }
      `}</style>

      {showRainbow && (
        <span key={rainbowKey} className="rainbow-fly" aria-hidden="true">
          🌈
        </span>
      )}

      <div className="w-full max-w-xl flex flex-col items-center gap-8">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Hi Emily —<br />
            <span className="text-amber-400">let&apos;s practice.</span>
          </h1>
          <p className="mt-4 text-zinc-400 text-base sm:text-lg">
            10 pitch prep questions for founders. Click when you&apos;re ready.
          </p>
        </div>

        <button
          onClick={getQuestion}
          className="mt-2 px-8 py-4 rounded-full bg-amber-400 text-zinc-950 font-extrabold text-lg tracking-wide hover:bg-amber-300 active:scale-95 transition-all shadow-lg shadow-amber-400/20"
        >
          Give me a question
        </button>

        {current && (
          <div
            className="w-full rounded-2xl border border-zinc-800 bg-zinc-900 p-6 sm:p-8 flex flex-col gap-4"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(12px)",
              transition: "opacity 0.3s ease, transform 0.3s ease",
            }}
          >
            <span className="inline-block self-start px-3 py-1 rounded-full bg-amber-400/10 text-amber-400 text-xs font-bold tracking-widest uppercase">
              {categoryLabel[current.category] ?? current.category}
            </span>
            <p className="text-white text-xl sm:text-2xl font-semibold leading-snug">
              {current.question}
            </p>
            <p className="text-zinc-400 text-sm sm:text-base border-t border-zinc-800 pt-4 leading-relaxed">
              💡 {current.tip}
            </p>
          </div>
        )}
      </div>

      <a
        href="https://buildbeautifully.lovable.app/"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-2 right-3 z-50 text-[11px] opacity-70 hover:opacity-100 px-2 py-1 bg-white/40 backdrop-blur-sm rounded-md no-underline text-current transition-opacity"
      >
        Learn how to build sites and apps like this with{" "}
        <span className="underline">Build Beautifully</span>
      </a>
    </main>
  );
}
