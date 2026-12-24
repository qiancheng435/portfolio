"use client";
import type { ReactElement } from "react";
import { ChevronRight } from "lucide-react";
import { flushSync } from "react-dom";
import {
  useId,
  useState,
  useRef,
  useEffect,
  useCallback,
  useSyncExternalStore,
} from "react";
const reduced = "(prefers-reduced-motion: reduce)";
function subscribe(callback: () => void) {
  const media = window.matchMedia(reduced);
  media.addEventListener("change", callback);
  window.addEventListener("resize", callback);
  return () => {
    media.removeEventListener("change", callback);
    window.removeEventListener("resize", callback);
  };
}
function columns() {
  return window.matchMedia("(max-width:640px)").matches
    ? 1
    : window.matchMedia("(max-width:960px)").matches
      ? 2
      : 3;
}
export function ScrollingRow({
  label,
  nextLabel,
  subtitle,
  children,
}: {
  label: string;
  nextLabel: string;
  subtitle?: string;
  children: ReactElement[];
}) {
  const rowId = useId();
  const visible = useSyncExternalStore(subscribe, columns, () => 3);
  const reduce = useSyncExternalStore(
    subscribe,
    () => matchMedia(reduced).matches,
    () => true,
  );
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [index, setIndex] = useState(0);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; start: number; id: number } | null>(null);
  const dragged = useRef(false);
  const [onscreen, setOnscreen] = useState(false);
  const position = useRef(0);
  const manual = useRef<number | null>(null);
  const [partial, setPartial] = useState(false);
  const looping = children.length > visible;
  const destination = useRef(0);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setOnscreen(entry.isIntersecting),
    );
    observer.observe(viewport.current!);
    return () => observer.disconnect();
  }, []);
  // Position is measured in card widths, including the gap. Recycle a card only
  // when it clears the left edge, keeping the fractional offset on every frame.
  const moveTo = useCallback((next: number) => {
    const el = track.current;
    if (!el) return;
    const whole = Math.floor(next);
    const fraction = next - whole;
    const old = position.current;
    position.current = next;
    if (
      Math.floor(old) !== whole ||
      Number.isInteger(old) !== Number.isInteger(next)
    ) {
      flushSync(() => {
        setIndex(whole);
        setPartial(fraction !== 0);
      });
    }
    el.style.translate = "calc(var(--step) * " + -fraction + ") 0";
  }, []);

  const running = looping && !reduce && !hover && !focus && onscreen;
  useEffect(() => {
    const el = track.current;
    if (!el || !running) return;
    let frame: number;
    let previous = performance.now();
    const tick = (now: number) => {
      const seconds = Math.max(0, Math.min(now - previous, 80)) / 1000;
      previous = now;
      if (manual.current === null) {
        moveTo(position.current + seconds / 10);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running, moveTo]);

  useEffect(
    () => () => {
      if (manual.current !== null) cancelAnimationFrame(manual.current);
    },
    [],
  );
  function step(direction: number) {
    if (!looping) return;
    if (manual.current !== null) cancelAnimationFrame(manual.current);
    const from = position.current;
    const base = manual.current === null ? from : destination.current;
    const target = direction > 0 ? Math.floor(base) + 1 : Math.ceil(base) - 1;
    destination.current = target;
    if (reduce) {
      manual.current = null;
      moveTo(target);
      return;
    }

    const start = performance.now();
    const slide = (now: number) => {
      const progress = Math.max(0, Math.min(1, (now - start) / 350));
      if (progress === 1) {
        moveTo(target);
        manual.current = null;
        return;
      }
      moveTo(from + (target - from) * (1 - (1 - progress) ** 3));
      manual.current = requestAnimationFrame(slide);
    };
    manual.current = requestAnimationFrame(slide);
  }
  return (
    <>
      <div className="row-heading">
        <div>
          <h2>{label}</h2>
          {subtitle && <p className="subtitle">{subtitle}</p>}
        </div>
        {looping && (
          <button
            type="button"
            className="row-next"
            aria-label={nextLabel}
            title={nextLabel}
            aria-controls={rowId}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setHover(true);
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse") setHover(false);
            }}
            onFocus={(e) => setFocus(e.currentTarget.matches(":focus-visible"))}
            onBlur={() => setFocus(false)}
            onClick={() => step(1)}
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        )}
      </div>
      <div
        id={rowId}
        role="region"
        aria-label={label}
        tabIndex={looping ? 0 : undefined}
        onKeyDown={(e) => {
          if (!looping || (e.key !== "ArrowRight" && e.key !== "ArrowLeft"))
            return;
          e.preventDefault();
          e.currentTarget.focus({ preventScroll: true });
          step(e.key === "ArrowRight" ? 1 : -1);
        }}
        ref={viewport}
        className={looping && partial ? "row-window in-motion" : "row-window"}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setHover(true);
        }}
        onPointerLeave={(e) => {
          if (
            e.pointerType === "mouse" &&
            !e.currentTarget.hasPointerCapture(e.pointerId)
          ) {
            drag.current = null;
            setHover(false);
          }
        }}
        onFocus={(e) => {
          if (!e.target.matches(":focus-visible")) return;
          setFocus(true);
          const item = e.target.getBoundingClientRect();
          const view = e.currentTarget.getBoundingClientRect();
          if (item.left < view.left) moveTo(Math.floor(position.current));
          else if (item.right > view.right) moveTo(Math.ceil(position.current));
        }}
        onBlur={() => setFocus(false)}
        onDragStart={(e) => e.preventDefault()}
        onPointerDown={(e) => {
          dragged.current = false;
          if (!looping || !e.isPrimary || e.button !== 0) return;
          if (manual.current !== null) {
            cancelAnimationFrame(manual.current);
            manual.current = null;
          }
          drag.current = {
            x: e.clientX,
            start: position.current,
            id: e.pointerId,
          };
          setHover(true);
        }}
        onPointerMove={(e) => {
          const origin = drag.current;
          if (!origin || origin.id !== e.pointerId) return;
          const distance = origin.x - e.clientX;
          if (!dragged.current && Math.abs(distance) < 6) return;
          if (!dragged.current) e.currentTarget.setPointerCapture(e.pointerId);
          dragged.current = true;
          const width =
            (e.currentTarget.clientWidth +
              parseFloat(getComputedStyle(track.current!).gap)) /
            visible;
          moveTo(origin.start + distance / width);
        }}
        onPointerUp={(e) => {
          if (drag.current?.id !== e.pointerId) return;
          drag.current = null;
          setHover(
            e.pointerType === "mouse" && e.currentTarget.matches(":hover"),
          );
        }}
        onPointerCancel={() => {
          drag.current = null;
          setHover(false);
        }}
        onClickCapture={(e) => {
          if (dragged.current && e.detail !== 0) {
            e.preventDefault();
            e.stopPropagation();
            dragged.current = false;
          }
        }}
      >
        <div className="row-track" ref={track}>
          {children.map((_, i) => {
            const card =
              children[
                (((index + i) % children.length) + children.length) %
                  children.length
              ];
            return (
              <div
                key={card.key}
                className="row-slide"
                inert={looping && i >= visible + Number(partial)}
              >
                {card}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
