"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import BackgroundOrbs from "./components/BackgroundOrbs";

const FEATURES = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
        <path d="M6.293 1.155A.5.5 0 0 1 6.5 1.5v13a.5.5 0 0 1-.854.354L1.707 11H.5a.5.5 0 0 1-.5-.5v-5A.5.5 0 0 1 .5 5h1.207l3.939-3.939a.5.5 0 0 1 .586-.106zm7.584 2.274a.5.5 0 0 1 0 .708L11.5 6.5l2.377 2.363a.5.5 0 1 1-.708.707L10.793 7.207l-2.377 2.376a.5.5 0 0 1-.707-.707L10.086 6.5 7.71 4.124a.5.5 0 0 1 .707-.707L10.793 5.79l2.377-2.362a.5.5 0 0 1 .707 0z"/>
      </svg>
    ),
    title: "Multiple voices",
    desc: "Access every voice installed on your device — dozens of languages, accents, and tones.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
        <path d="M6 12.5a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 0 1h-3a.5.5 0 0 1-.5-.5zm-2-3a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5zm-2-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5z"/>
      </svg>
    ),
    title: "Ambient soundscapes",
    desc: "Pair your speech with immersive backgrounds — deep space, lofi beats, summer rain.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
        <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5z"/>
        <path d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708l3 3z"/>
      </svg>
    ),
    title: "Multi-format export",
    desc: "Save your speech as WAV, MP3, WebM, or even MP4 and MKV video files.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
        <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5z"/>
      </svg>
    ),
    title: "Fully private",
    desc: "Zero network calls. Your text never leaves the browser — no servers, no tracking, no cloud.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
        <path d="M8.515 1.019A7 7 0 0 0 8 1V0a8 8 0 0 1 .589.022l-.074.997zm2.004.45a7.003 7.003 0 0 0-.985-.299l.16-.987c.38.062.749.161 1.099.297l-.274.99zm2.005 1.45a7.03 7.03 0 0 0-.796-.548l.492-.87c.33.186.64.4.927.64l-.623.778zm1.45 2.005a7.03 7.03 0 0 0-.548-.796l.778-.623c.24.287.454.597.64.927l-.87.492zm.45 2.004a7.003 7.003 0 0 0-.3-.985l.99-.273c.136.35.235.719.297 1.099l-.987.16zM8 15A7 7 0 1 1 8 1v1a6 6 0 1 0 0 12v1zm0-7v-3.5a.5.5 0 0 0-1 0V8a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8z"/>
      </svg>
    ),
    title: "History & Favorites",
    desc: "Every phrase you speak is saved locally. Star your favorites to pin them for quick replay.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
        <path d="M1 11a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1v-3zm5-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7zm5-5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V2z"/>
      </svg>
    ),
    title: "Real-time waveform",
    desc: "Watch your words come alive with an animated waveform visualizer as speech plays.",
  },
];

const STEPS = [
  { n: "01", title: "Paste your text", desc: "Drop anything in — a script, an article, a message, a poem. Up to 5,000 characters." },
  { n: "02", title: "Choose a voice", desc: "Pick from all voices installed on your system. Adjust speed, pitch, and volume." },
  { n: "03", title: "Speak or export", desc: "Hit play to hear it instantly, or record and save as an audio or video file." },
];

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  return (
    <div className="relative min-h-screen bg-[var(--background)] text-[var(--foreground)] overflow-x-hidden">
      <BackgroundOrbs />

      {/* Nav */}
      <nav className="relative z-20 flex items-center justify-between px-6 md:px-12 py-5 border-b border-[var(--card-border)] backdrop-blur-sm">
        <div className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assests/banner.png" alt="VromeTTS" className="h-8 w-auto object-contain select-none" />
        </div>
        <Link
          href="/tts"
          className="btn-primary text-sm py-2 px-5"
        >
          Open App →
        </Link>
      </nav>

      {/* Hero */}
      <section className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-20 pb-16 md:pt-28 md:pb-24">
        <div className={`transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 rounded-full bg-[var(--surface-1)] border border-[var(--card-border)] backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[var(--accent-primary)] animate-pulse"></span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">100% browser-native · Zero servers</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.1] mb-6">
            Your text,{" "}
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: "var(--accent-gradient)" }}>
              spoken aloud.
            </span>
            <br />
            Instantly.
          </h1>

          <p className="text-lg md:text-xl text-[var(--text-secondary)] max-w-xl mx-auto mb-10 leading-relaxed">
            VromeTTS turns any text into natural speech using only your browser. No accounts, no APIs, no tracking — just words and sound.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/tts" className="btn-primary text-base py-3 px-8">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                <path d="M11.596 8.697l-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393z" />
              </svg>
              Start speaking
            </Link>
            <a
              href="https://github.com/aryanshrai03/vrometts"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-base py-3 px-8"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>
              </svg>
              View source
            </a>
          </div>
        </div>

        {/* Mini preview card */}
        <div className={`mt-16 w-full max-w-2xl transition-all duration-1000 delay-300 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <div className="glass-card p-6 text-left">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500/60"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/60"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/60"></div>
              <span className="ml-3 text-xs text-[var(--text-muted)] font-mono">vrometts — browser</span>
            </div>
            <div className="bg-[var(--surface-1)] rounded-xl p-4 text-sm text-[var(--text-secondary)] font-mono leading-relaxed mb-4 border border-[var(--card-border)]">
              "The future of audio belongs to anyone with a browser. Type your words, choose your voice — the rest is just air moving."
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[var(--accent-primary)]/20 border border-[var(--accent-primary)]/30 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" className="text-[var(--accent-primary)]" viewBox="0 0 16 16">
                    <path d="M11.596 8.697l-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393z" />
                  </svg>
                </div>
                <div className="flex gap-1 items-center">
                  {Array.from({ length: 18 }).map((_, i) => (
                    <div
                      key={i}
                      className="w-1 rounded-full bg-[var(--accent-primary)]"
                      style={{
                        height: `${8 + Math.abs(Math.sin(i * 0.8)) * 20}px`,
                        opacity: 0.6 + Math.abs(Math.sin(i * 0.5)) * 0.4,
                        animation: `waveBar ${0.6 + (i % 4) * 0.1}s ease-in-out infinite`,
                        animationDelay: `${i * 0.04}s`,
                      }}
                    />
                  ))}
                </div>
              </div>
              <span className="text-xs text-[var(--text-muted)] font-mono">0:04 / 0:12</span>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative z-10 px-6 md:px-12 py-16 md:py-24 border-t border-[var(--card-border)]">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)] text-center mb-3">How it works</p>
          <h2 className="text-2xl md:text-3xl font-bold text-center text-[var(--text-primary)] mb-12">Three steps to audio</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS.map((step) => (
              <div key={step.n} className="glass-card p-6 text-center hover:border-[var(--card-hover-border)] transition-all">
                <div className="text-4xl font-bold text-[var(--accent-primary)] opacity-30 mb-3" style={{ fontVariantNumeric: "tabular-nums" }}>{step.n}</div>
                <h3 className="text-base font-semibold text-[var(--text-primary)] mb-2">{step.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section className="relative z-10 px-6 md:px-12 py-16 md:py-24 border-t border-[var(--card-border)]">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)] text-center mb-3">Features</p>
          <h2 className="text-2xl md:text-3xl font-bold text-center text-[var(--text-primary)] mb-12">Everything you need, nothing you don't</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map((feat) => (
              <div key={feat.title} className="glass-card p-5 hover:border-[var(--card-hover-border)] transition-all group">
                <div className="w-10 h-10 rounded-xl bg-[var(--accent-primary)]/10 border border-[var(--accent-primary)]/20 flex items-center justify-center text-[var(--accent-primary)] mb-4 group-hover:bg-[var(--accent-primary)]/20 transition-colors">
                  {feat.icon}
                </div>
                <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-1.5">{feat.title}</h3>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 px-6 md:px-12 py-16 md:py-24 border-t border-[var(--card-border)]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl md:text-4xl font-bold text-[var(--text-primary)] mb-4">Ready to hear your words?</h2>
          <p className="text-[var(--text-secondary)] mb-8">No sign-up. No install. Open the app and start speaking in seconds.</p>
          <Link href="/tts" className="btn-primary text-base py-3 px-10 inline-flex">
            Open VromeTTS →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[var(--card-border)] px-6 md:px-12 py-8">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <div className="flex items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assests/banner.png" alt="VromeTTS" className="h-5 w-auto object-contain opacity-50" />
          </div>
          <p>&copy; {new Date().getFullYear()} VromeTTS — Powered by Web Speech API. Open source.</p>
          <a href="https://github.com/aryanshrai03/vrometts" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text-secondary)] transition-colors">GitHub →</a>
        </div>
      </footer>
    </div>
  );
}
