"use client";
import {
  createContext,
  useContext,
  useSyncExternalStore,
  useEffect,
  type ReactNode,
} from "react";

import type { Mode, Text } from "@/types/portfolio";
import { messages, type Key } from "@/i18n/messages";

const Language = createContext<Mode>("en");
const eventName = "portfolio-language";
function listen(fn: () => void) {
  window.addEventListener(eventName, fn);
  window.addEventListener("storage", fn);
  return () => {
    window.removeEventListener(eventName, fn);
    window.removeEventListener("storage", fn);
  };
}
let fallback: Mode = "en";
function read(): Mode {
  try {
    const saved = localStorage.getItem(eventName);
    return saved === "zh" ? saved : "en";
  } catch {
    return fallback;
  }
}
export function change(mode: Mode) {
  fallback = mode;
  try {
    localStorage.setItem(eventName, mode);
  } catch {}
  window.dispatchEvent(new Event(eventName));
}
export function Provider({ children }: { children: ReactNode }) {
  const mode = useSyncExternalStore(listen, read, () => "en" as Mode);
  useEffect(() => {
    document.documentElement.lang = mode === "zh" ? "zh-Hans" : "en";
    document.documentElement.dataset.mode = mode;
  }, [mode]);
  return <Language.Provider value={mode}>{children}</Language.Provider>;
}
export function useLanguage() {
  const mode = useContext(Language);
  const tr = (v: Text) => v[mode];
  return { mode, tr, t: (k: Key) => tr(messages[k]) };
}
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
export function Prose({ value }: { value: Text }) {
  const { tr } = useLanguage();
  return <>{tr(value)}</>;
}
