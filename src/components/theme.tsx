"use client";
import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useLanguage } from "./language";

const key = "portfolio-theme";
const event = "portfolio-theme-change";
function subscribe(callback: () => void) {
  const sync = (e: StorageEvent) => {
    if (e.key === key || e.key === null) {
      document.documentElement.dataset.theme =
        e.newValue === "light" ? "light" : "dark";
      callback();
    }
  };
  window.addEventListener(event, callback);
  window.addEventListener("storage", sync);
  return () => {
    window.removeEventListener(event, callback);
    window.removeEventListener("storage", sync);
  };
}
export function ThemeToggle() {
  const { t } = useLanguage();
  const light = useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.theme === "light",
    () => false,
  );
  const toggle = () => {
    const mode = light ? "dark" : "light";
    document.documentElement.dataset.theme = mode;
    try {
      localStorage.setItem(key, mode);
    } catch {}
    window.dispatchEvent(new Event(event));
  };
  return (
    <button
      className="theme-toggle"
      type="button"
      role="switch"
      aria-checked={light}
      aria-label={t("lightTheme")}
      title={t(light ? "switchDark" : "switchLight")}
      onClick={toggle}
    >
      <span className="switch-track">
        <span className="switch-thumb">
          <Moon size={15} className="moon" />
          <Sun size={16} className="sun" />
        </span>
      </span>
    </button>
  );
}
