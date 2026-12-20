"use client";

// Browser-only helpers: saved cards + recent questions (localStorage, never sent anywhere),
// text-to-speech for the Japanese line, and voice input.
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

// ---------- localStorage store ----------
type Recent = { q: string; item_id: string | null; at: number };
type State = { saved: string[]; recent: Recent[] };
const KEY = "jd:v1";
const EMPTY: State = { saved: [], recent: [] };
let cache: State | null = null;
const listeners = new Set<() => void>();

function read(): State {
  if (cache) return cache;
  try {
    cache = { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
  } catch {
    cache = EMPTY;
  }
  return cache!;
}
function write(next: State) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
  listeners.forEach((l) => l());
}
function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useStore() {
  const state = useSyncExternalStore(subscribe, read, () => EMPTY);
  const toggleSaved = useCallback((id: string) => {
    const s = read();
    write({ ...s, saved: s.saved.includes(id) ? s.saved.filter((x) => x !== id) : [id, ...s.saved] });
  }, []);
  const addRecent = useCallback((q: string, item_id: string | null) => {
    const s = read();
    const recent = [{ q, item_id, at: Date.now() }, ...s.recent.filter((r) => r.q.toLowerCase() !== q.toLowerCase())].slice(0, 6);
    write({ ...s, recent });
  }, []);
  const clearRecent = useCallback(() => write({ ...read(), recent: [] }), []);
  return { ...state, toggleSaved, addRecent, clearRecent };
}

// ---------- speech out ----------
export function speak(text: string, lang = "ja-JP") {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return false;
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  u.rate = 0.9;
  const voice = synth.getVoices().find((v) => v.lang.replace("_", "-").startsWith(lang.slice(0, 2)));
  if (voice) u.voice = voice;
  synth.speak(u);
  return true;
}

// ---------- speech in ----------
type Rec = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
};

export function useVoiceInput(onText: (t: string, final: boolean) => void) {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const rec = useRef<Rec | null>(null);
  const cb = useRef(onText);
  useEffect(() => {
    cb.current = onText;
  });

  useEffect(() => {
    const w = window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec };
    const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!Ctor) return;
    const r = new Ctor();
    r.lang = "en-US";
    r.interimResults = true;
    r.continuous = false;
    r.onresult = (e) => {
      let text = "";
      let final = false;
      for (let i = 0; i < e.results.length; i++) {
        text += e.results[i][0].transcript;
        if (e.results[i].isFinal) final = true;
      }
      cb.current(text, final);
    };
    r.onend = () => setListening(false);
    r.onerror = () => setListening(false);
    rec.current = r;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- feature detection runs once on mount
    setSupported(true);
  }, []);

  const toggle = useCallback(() => {
    const r = rec.current;
    if (!r) return;
    if (listening) {
      r.stop();
      setListening(false);
    } else {
      try {
        r.start();
        setListening(true);
      } catch {
        setListening(false);
      }
    }
  }, [listening]);

  return { supported, listening, toggle };
}

export function nowHHMM() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}
