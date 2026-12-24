"use client";
import { asset } from "@/data/asset";
import { useId, useState } from "react";
import type { Course } from "@/types/portfolio";
import Link from "next/link";
import Image from "next/image";
import { PhotoStack } from "./photo-stack";
import { SkillCarousel } from "./skills";
import { ArrowRight, ArrowUpRight, ChevronDown, Zap } from "lucide-react";
import {
  profile as p,
  experience,
  skills,
  education,
  certifications,
} from "@/data/profile";
import { projects } from "@/data/projects";
import { web } from "@/types/portfolio";
import { Prose, useLanguage, usePageTitle } from "./language";
import { Contact, Resume, Socials } from "./shell";
import { Directory, Tags } from "./projects";

function Hero() {
  const { t, tr } = useLanguage();
  usePageTitle(tr(p.name) + " · " + tr(p.specialty));
  return (
    <>
      <nav aria-label={t("crumb")} className="crumb">
        <a href="#home">{t("home")}</a> / {t("portfolio")}
      </nav>
      <section className="hero">
        <div className="hero-labels">
          <span className="eyebrow">
            <Zap size={13} fill="currentColor" />
            {t("eyebrow")}
          </span>
          {p.available && <span className="status">{t("available")}</span>}
        </div>
        <h1>
          {tr(p.name)} <span className="middot">·</span>{" "}
          <span className="specialty">
            <Prose value={p.specialty} />
          </span>
        </h1>
        <div className="actions">
          <a className="btn primary" href="#projects">
            {t("view")}
            <ArrowRight size={17} />
          </a>
          <Resume />
          <Socials />
        </div>
      </section>
    </>
  );
}
function About() {
  const { t } = useLanguage();
  return (
    <section id="about">
      <h2>{t("me")}</h2>
      <p>
        <Prose value={p.about} />
      </p>
      <p>
        <Prose value={p.focus} />
      </p>
      <PhotoStack />
    </section>
  );
}
function Coursework({
  courses,
  previewCodes,
}: {
  courses: Course[];
  previewCodes?: string[];
}) {
  const { t, tr } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const id = useId();
  const preview = previewCodes
    ? courses.filter((course) => previewCodes.includes(course.code))
    : courses;
  const canExpand = preview.length > 0 && preview.length < courses.length;
  const visible = canExpand && !expanded ? preview : courses;
  return (
    <div className="coursework">
      <h4>{t("coursework")}</h4>
      <ul id={id}>
        {visible.map((course) => (
          <li key={course.code}>
            <a href={course.url} target="_blank" rel="noopener noreferrer">
              <span>{course.code}</span>
              {tr(course.name)}
              <ArrowUpRight size={13} />
            </a>
          </li>
        ))}
      </ul>
      {canExpand && (
        <button
          type="button"
          className="course-toggle"
          aria-controls={id}
          aria-expanded={expanded}
          onClick={(event) => {
            const list = document.getElementById(id);
            const keyboard = event.detail === 0;
            setExpanded(!expanded);
            requestAnimationFrame(() => {
              if (expanded) {
                list
                  ?.closest("article")
                  ?.scrollIntoView({ block: "nearest", behavior: "instant" });
              } else if (keyboard) {
                list?.querySelector("a")?.focus();
              }
            });
          }}
        >
          {t(expanded ? "showLess" : "showMore")}
          <ChevronDown size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
function Background() {
  const { t, tr } = useLanguage();

  return (
    <>
      {!!experience.length && (
        <section className="block-section" id="experience">
          <h2>{t("experience")}</h2>
          {experience.map((e) => (
            <article key={e.position.en} className="panel institution">
              <div>
                <div className="job-header">
                  <div>
                    <h3>{tr(e.position)}</h3>
                    <div className="organization">{tr(e.company)}</div>
                  </div>
                  <div className="job-meta">
                    <div>{tr(e.dates)}</div>
                    {e.location && <div>{tr(e.location)}</div>}
                  </div>
                </div>
                <ul className="job-details">
                  {e.bullets.map((point) => (
                    <li key={point.en}>{tr(point)}</li>
                  ))}
                </ul>
                <div className="split">
                  {e.skills && <Tags items={e.skills} />}
                  {projects
                    .filter((item) => e.projects?.includes(item.slug))
                    .map((item) => (
                      <Link
                        key={item.slug}
                        className="social"
                        href={"/projects/" + item.slug}
                      >
                        {tr(item.title)}
                        <ArrowRight size={14} />
                      </Link>
                    ))}
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
      {!!skills.length && <SkillCarousel groups={skills} />}
      {!!education.length && (
        <section className="block-section" id="education">
          <h2>{t("education")}</h2>
          {education.map((e) => (
            <article className="panel institution" key={e.university.en}>
              {e.logo && (
                <div className="org-logo">
                  <Image
                    alt=""
                    src={asset(e.logo)}
                    width={180}
                    height={42}
                    unoptimized={e.logo.endsWith(".svg")}
                  />
                </div>
              )}
              <div>
                <div className="job-header">
                  <div>
                    <h3>{tr(e.university)}</h3>
                    <div className="degree">
                      {[
                        tr(e.degree),
                        e.major && tr(e.major),
                        e.gpa && "GPA\u00a0" + e.gpa,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </div>
                  </div>
                  <div className="job-meta">
                    {e.graduation && <div>{tr(e.graduation)}</div>}
                    {e.location && <div>{tr(e.location)}</div>}
                  </div>
                </div>
                {!!e.coursework?.length && (
                  <Coursework
                    courses={e.coursework}
                    previewCodes={e.previewCodes}
                  />
                )}
                {e.honors && <p className="honors">{tr(e.honors)}</p>}
              </div>
            </article>
          ))}
        </section>
      )}
      {!!certifications.length && (
        <section className="block-section">
          <h2>{t("certs")}</h2>
          {certifications.map((c) => (
            <article className="panel" key={c.name.en}>
              <h3>{tr(c.name)}</h3>
              {[c.issuer, c.date].filter(Boolean).join(" · ")}{" "}
              {web(c.url) && (
                <a className="social" href={web(c.url)}>
                  {t("verify")}
                  <ArrowUpRight size={14} />
                </a>
              )}
            </article>
          ))}
        </section>
      )}
    </>
  );
}
export function Home() {
  return (
    <>
      <Hero />
      <Directory />
      <Background />
      <About />
      <Contact />
    </>
  );
}
