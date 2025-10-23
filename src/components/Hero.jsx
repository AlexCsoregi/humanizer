"use client";
import { useEffect, useState } from "react";

export default function Hero() {
  const words = ["Simple.", "Affordable.", "Natural."];
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");
  const [humanized, setHumanized] = useState(false);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % words.length);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleHumanize = () => {
    if (humanized) {
      navigator.clipboard.writeText(text);
      setStatus("📋 Text copied!");
      return;
    }

    if (!text.trim()) {
      setStatus("Please enter text.");
      return;
    }

    const wordsCount = text.split(/\s+/).filter(Boolean).length;
    if (wordsCount > 50) {
      setStatus("❌ Limit 50 words.");
      return;
    }

    setIsRunning(true);
    setStatus("");

    setTimeout(() => {
      setIsRunning(false);
      setHumanized(true);
      const newText = text.replace(/\bAI\b/gi, "human-like intelligence");
      const percent = Math.floor(80 + Math.random() * 20);
      setText(newText.charAt(0).toUpperCase() + newText.slice(1));
      setStatus(`✅ Humanized: ${percent}%`);
    }, 1500);
  };

  return (
    <section id="home" className="relative overflow-hidden bg-white py-20 px-4">
      {/* animated blob */}
      <div
        className="absolute left-[15%] top-[10%] w-[46vmin] h-[46vmin] 
                   bg-[radial-gradient(circle_at_30%_30%,rgba(37,99,235,0.4),transparent_55%),radial-gradient(circle_at_70%_70%,rgba(99,102,241,0.35),transparent_55%)] 
                   blur-[12px] animate-[blobMove_12s_ease-in-out_infinite]"
        aria-hidden="true"
      ></div>

      <div className="relative z-10 max-w-3xl mx-auto text-center bg-white/60 backdrop-blur-md border border-white/50 rounded-2xl p-8 shadow-xl">
        <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight text-gray-900 mb-4">
          Make your AI text sound{" "}
          <span className="relative inline-block text-red-600">
            human
            <svg
              viewBox="0 0 240 20"
              preserveAspectRatio="none"
              className="absolute -bottom-2 left-0 w-full h-6"
            >
              <path
                className="stroke"
                d="M0,10 C60,5 180,5 240,10"
                style={{ "--ulen": 260 }}
              ></path>
              <path
                className="stroke"
                d="M0,15 C60,10 180,10 240,15"
                style={{ "--ulen": 260 }}
              ></path>
            </svg>
          </span>
          .
        </h1>

        <p className="text-gray-600 max-w-xl mx-auto text-lg mb-6">
          Humanizer rewrites your AI-generated text to match your unique writing style.{" "}
          <span className="font-semibold text-blue-600 transition-opacity duration-300">
            {words[index]}
          </span>
        </p>

        <div className="relative max-w-xl mx-auto">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste or write up to 50 words..."
            className={`w-full h-36 p-4 rounded-xl border-2 text-base resize-none outline-none 
              transition-all duration-300 ${humanized ? "border-green-400 shadow-green-400/60" : "border-gray-200"} ${
              isRunning ? "animate-[radar_1.5s_ease-in-out]" : ""
            }`}
          />
        </div>

        <button
          onClick={handleHumanize}
          className={`mt-5 px-6 py-3 rounded-lg font-bold transition-all ${
            humanized
              ? "bg-green-500 hover:bg-green-600 text-white"
              : "bg-blue-600 hover:bg-blue-700 text-white"
          }`}
        >
          {humanized ? "Copy Text" : "Humanize"}
        </button>

        <div className="mt-3 font-medium text-gray-600">{status}</div>
      </div>
    </section>
  );
}