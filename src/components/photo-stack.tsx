"use client";
import { asset } from "@/data/asset";

import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import { ArrowRight, Camera } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useInView,
  useIsPresent,
  useReducedMotion,
} from "motion/react";
import { moments } from "@/data/moments";
import { useLanguage } from "./language";

const intervalMs = 2000;
const reducedMotion = "(prefers-reduced-motion: reduce)";

function subscribeToPlayback(callback: () => void) {
  const media = window.matchMedia(reducedMotion);
  media.addEventListener("change", callback);
  document.addEventListener("visibilitychange", callback);
  return () => {
    media.removeEventListener("change", callback);
    document.removeEventListener("visibilitychange", callback);
  };
}

const layers = [
  { x: 0, y: 0, rotate: -2, scale: 1 },
  { x: 13, y: -3, rotate: 5, scale: 0.99 },
  { x: -13, y: 0, rotate: -8, scale: 0.97 },
];
const spring = {
  type: "spring",
  stiffness: 325,
  damping: 25,
  mass: 0.85,
} as const;
const number = (n: number) => String(n).padStart(2, "0");

function PhotoPrint({ i, depth }: { i: number; depth: number }) {
  const photo = moments[i];
  const pose = layers[depth];
  const count = moments.length;
  const reduced = useReducedMotion();
  // Stack order must reset even when a print returns before its exit has finished.
  const present = useIsPresent();
  return (
    <motion.span
      className="polaroid"
      aria-hidden="true"
      data-depth={present ? depth : undefined}
      style={{ zIndex: present ? layers.length - depth : 4 }}
      initial={reduced ? false : { ...layers[2], opacity: 0 }}
      animate={{ ...pose, opacity: 1 }}
      exit={
        reduced || depth > 0
          ? { opacity: 0, transition: { duration: 0 } }
          : {
              x: -115,
              y: -14,
              rotate: -14,
              scale: 0.95,
              opacity: 0,
              transition: {
                ...spring,
                opacity: { delay: 0.04, duration: 0.18 },
              },
            }
      }
      transition={reduced ? { duration: 0 } : spring}
    >
      <span className="print">
        <Image
          fill
          sizes="310px"
          alt=""
          src={asset(photo.src)}
          style={{ objectPosition: photo.position }}
          draggable={false}
          loading="eager"
        />
      </span>
      <span className="print-footer">
        <span>
          {number(i + 1)} / {number(count)}
        </span>
        <ArrowRight size={17} strokeWidth={2.2} />
      </span>
    </motion.span>
  );
}

export function PhotoStack() {
  const { t, tr } = useLanguage();
  const [index, setIndex] = useState(0);
  const caption = useId();
  const active = moments[index];
  const count = moments.length;
  const stack = useRef<HTMLButtonElement>(null);
  const inView = useInView(stack);
  const [hovered, setHovered] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const canPlay = useSyncExternalStore(
    subscribeToPlayback,
    () => !document.hidden && !window.matchMedia(reducedMotion).matches,
    () => false,
  );
  const playing = count > 1 && canPlay && inView && !hovered && !keyboardFocus;

  // Give each new photo a full interval, including after a tap or a pause.
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(
      () => setIndex((index + 1) % count),
      intervalMs,
    );
    return () => window.clearTimeout(timer);
  }, [playing, index, count]);

  if (!active) return null;

  return (
    <figure
      className="album"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setHovered(false);
      }}
      onPointerDown={() => setKeyboardFocus(false)}
      onFocus={(e) => setKeyboardFocus(e.target.matches(":focus-visible"))}
      onBlur={() => setKeyboardFocus(false)}
    >
      <div className="photo-stage">
        <button
          type="button"
          ref={stack}
          className="photo-stack"
          aria-label={
            number(index + 1) + " / " + number(count) + " · " + t("nextPhoto")
          }
          aria-describedby={caption}
          onClick={() => setIndex((i) => (i + 1) % count)}
        >
          <AnimatePresence initial={false}>
            {layers.slice(0, count).map((_, depth) => {
              const i = (index + depth) % count;
              return <PhotoPrint key={moments[i].src} i={i} depth={depth} />;
            })}
          </AnimatePresence>
        </button>
      </div>
      <figcaption>
        <div
          id={caption}
          aria-live={playing ? "off" : "polite"}
          aria-atomic="true"
          className="moment-copy"
        >
          <span className="moment-event">
            <Camera size={16} aria-hidden="true" />
            {tr(active.event)}
          </span>
          <strong>{tr(active.title)}</strong>
          <span className="sr-only">{tr(active.alt)}</span>
        </div>
        <div
          className="photo-picker"
          role="group"
          aria-label={t("choosePhoto")}
        >
          {moments.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              aria-label={tr(photo.title)}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            >
              <Image
                src={asset(photo.src)}
                width={120}
                height={96}
                alt=""
                style={{ objectPosition: photo.position }}
                draggable={false}
              />
            </button>
          ))}
        </div>
      </figcaption>
    </figure>
  );
}
