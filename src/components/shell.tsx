"use client";
import { asset } from "@/data/asset";
import { ThemeToggle } from "./theme";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUp,
  ChevronDown,
  Download,
  Globe2,
  Menu,
  X,
  Mail,
  ArrowUpRight,
  Copy,
  Check,
} from "lucide-react";
import { profile as p, experience, education } from "@/data/profile";
import { change, useLanguage, Prose } from "./language";
import { languages, type Key } from "@/i18n/messages";
import { web, type Mode } from "@/types/portfolio";

const links: Key[] = [
  "home",
  "projects",
  ...(experience.length ? ["experience" as const] : []),
  "skills",
  ...(education.length ? ["education" as const] : []),
  "about",
];
function Brand() {
  const { tr } = useLanguage();
  return (
    <Link className="brand" href="/#home">
      <span aria-hidden="true">{p.initials}</span>
      {tr(p.name)}
    </Link>
  );
}
export function Resume({ short = false }: { short?: boolean }) {
  const { t } = useLanguage();
  return p.resume ? (
    <a
      download
      href={asset(p.resume)}
      className={short ? "nav-link" : "btn ghost"}
    >
      <Download size={16} />
      {t(short ? "resume" : "download")}
    </a>
  ) : null;
}
export function Socials() {
  return (
    <>
      {[
        ["GitHub", web(p.github)],
        ["Tableau", web(p.tableau)],
        ["Kaggle", web(p.kaggle)],
        ["LinkedIn", web(p.linkedin)],
      ].map(
        ([label, url]) =>
          url && (
            <a
              key={label}
              className="social"
              href={url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {label}
              <ArrowUpRight size={15} />
            </a>
          ),
      )}
    </>
  );
}
export function Navbar() {
  const { mode, t } = useLanguage();
  const path = usePathname();
  const [open, setOpen] = useState<"menu" | "language" | null>(null);
  const [active, setActive] = useState("home");
  const bar = useRef<HTMLElement>(null);
  const lang = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const update = () => {
      if (path !== "/") {
        setActive("projects");
        return;
      }
      const sections =
        document.querySelectorAll<HTMLElement>("main section[id]");
      const reached = Array.from(sections).filter(
        (el) => el.getBoundingClientRect().top <= 100,
      );
      const bottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      const target = location.hash.slice(1);
      const anchor = document.getElementById(target);
      const aligned =
        anchor &&
        anchor.getBoundingClientRect().top >= 0 &&
        anchor.getBoundingClientRect().top < window.innerHeight;
      if (bottom && aligned && links.some((k) => k === target)) {
        setActive(target);
      } else if (bottom) {
        setActive("about");
      } else {
        setActive(reached.at(-1)?.id ?? "home");
      }
    };
    update();
    const close = (e: Event) => {
      if (!bar.current?.contains(e.target as Node)) setOpen(null);
    };
    window.addEventListener("hashchange", update);
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, { passive: true });
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    return () => {
      window.removeEventListener("hashchange", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update);
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, [path]);
  const nav = links.map((k) => (
    <Link
      key={k}
      aria-current={active === k ? "location" : undefined}
      prefetch={false}
      href={"/#" + k}
    >
      {t(k)}
    </Link>
  ));
  return (
    <header
      ref={bar}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          (open === "menu" ? menu : lang).current?.focus();
          setOpen(null);
        }
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) setOpen(null);
      }}
    >
      <a className="skip" href="#content">
        {t("skip")}
      </a>
      <div className="nav-wrap">
        <Brand />
        <nav aria-label={t("mainNav")} className="desktop">
          {nav}
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          <div className="relative">
            <button
              className="nav-link"
              aria-label={t("language") + " " + languages[mode]}
              ref={lang}
              aria-expanded={open === "language"}
              onClick={() => setOpen(open === "language" ? null : "language")}
            >
              <Globe2 size={16} />
              {languages[mode]}
              <ChevronDown size={13} />
            </button>
            {open === "language" && (
              <div className="dropdown">
                {(Object.keys(languages) as Mode[]).map((k) => (
                  <button
                    key={k}
                    aria-pressed={mode === k}
                    onClick={() => {
                      change(k);
                      setOpen(null);
                      lang.current?.focus();
                    }}
                  >
                    {languages[k]}
                    {mode === k && <Check size={14} />}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="desktop">
            <Resume short />
          </div>
          <Link className="gold-link desktop" href="/#contact">
            <Mail size={15} />
            {t("contact")}
          </Link>
          <button
            className="mobile-toggle"
            ref={menu}
            aria-label={t("menu")}
            aria-expanded={open === "menu"}
            onClick={() => setOpen(open === "menu" ? null : "menu")}
          >
            {open === "menu" ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open === "menu" && (
        <nav aria-label={t("mainNav")} className="mobile-menu">
          {nav}
          <Resume short />
          <Link href="/#contact">{t("contact")}</Link>
        </nav>
      )}
    </header>
  );
}
export function Contact() {
  const { t, tr } = useLanguage();
  const [state, setState] = useState<"copy" | "copied" | "failed">("copy");
  async function copy() {
    try {
      await navigator.clipboard.writeText(p.email!);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("copy"), 2500);
  }
  return (
    <section id="contact" className="contact">
      <div>
        <h2>{t("connect")}</h2>
        {p.location && <p>{tr(p.location)}</p>}
        {p.available && (
          <p>
            {t("available")}
            {p.workModes && " · " + tr(p.workModes)}
          </p>
        )}
        {p.email && (
          <div className="flex flex-wrap items-center gap-x-3">
            <a href={"mailto:" + p.email}>{p.email}</a>
            <button className="social" onClick={copy} aria-live="polite">
              {state === "copied" ? <Check size={15} /> : <Copy size={15} />}
              {t(state)}
            </button>
          </div>
        )}
      </div>
      <div className="actions">
        <Socials />
        <Resume />
      </div>
    </section>
  );
}
export function Footer() {
  const { t, tr } = useLanguage();
  return (
    <footer>
      <div className="foot-inner">
        <div>
          <Brand />
          <p>
            <Prose value={p.specialty} />
          </p>
        </div>
        <nav aria-label={t("quick")}>
          {links.map((k) => (
            <Link key={k} prefetch={false} href={"/#" + k}>
              {t(k)}
            </Link>
          ))}
        </nav>
        <div className="actions">
          <Socials />
        </div>
      </div>
      <div className="base">
        © {new Date().getFullYear()} {tr(p.name)}
        <a href="#home">
          {t("top")}
          <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  );
}
