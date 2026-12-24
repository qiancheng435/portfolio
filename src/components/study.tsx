"use client";
import { asset } from "@/data/asset";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/projects";
import type { Project, Section } from "@/types/portfolio";
import { profile } from "@/data/profile";
import { useLanguage, Prose, usePageTitle } from "./language";
import { Actions, Details, Tags, ProjectIcon, Card } from "./projects";
const sections: (Section | "tools" | "images")[] = [
  "overview",
  "problem",
  "objectives",
  "responsibilities",
  "approach",
  "architecture",
  "tools",
  "implementation",
  "images",
  "results",
  "challenges",
  "lessons",
];
export function Study({ project: p }: { project: Project }) {
  const { t, tr } = useLanguage();
  usePageTitle(
    (p.sample ? t("demo") + " · " : "") +
      tr(p.title) +
      " | " +
      tr(profile.name),
  );
  const back = "/#projects";
  const score = (a: Project) =>
    Number(p.category.en === a.category.en) * 3 +
    Number(p.industry.en === a.industry.en) * 2 +
    p.tech.filter((item) => a.tech.includes(item)).length;
  const related = projects
    .filter((a) => a.slug !== p.slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, 3);
  return (
    <>
      <nav aria-label={t("crumb")} className="crumb">
        <Link href="/#home">{t("home")}</Link> /{" "}
        <Link href={back}>{t("projects")}</Link> / {tr(p.title)}
      </nav>
      <article className="study">
        <div className="card-heading">
          <ProjectIcon project={p} />
          <h1>{tr(p.title)}</h1>
        </div>
        <Details project={p} />
        {p.sample && <div className="notice">{t("notice")}</div>}
        <p className="intro">
          <Prose value={p.summary} />
        </p>
        {sections.map((k) => {
          if (k === "tools")
            return p.tech.length ? (
              <section key={k}>
                <h2>{t(k)}</h2>
                <Tags items={p.tech} />
              </section>
            ) : null;
          if (k === "images")
            return p.images?.length ? (
              <section key={k}>
                <h2>{t(k)}</h2>
                {p.images.map((i) => (
                  <figure key={i.path}>
                    <a href={asset(i.path)}>
                      <Image
                        width={2400}
                        height={1616}
                        sizes="(max-width: 900px) 95vw, 860px"
                        src={asset(i.path)}
                        alt={tr(i.alt)}
                      />
                    </a>
                    <figcaption>{tr(i.alt)}</figcaption>
                  </figure>
                ))}
              </section>
            ) : null;
          const value = p.sections[k];
          return value ? (
            <section key={k}>
              <h2>{t(k)}</h2>
              <p>
                <Prose value={value} />
              </p>
            </section>
          ) : null;
        })}
        <div className="actions">
          <Link className="btn ghost" href={back}>
            <ArrowLeft size={15} />
            {t("back")}
          </Link>
          <Actions project={p} />
        </div>
      </article>
      {!!related.length && (
        <section className="block-section">
          <h2>{t("related")}</h2>
          <div className="grid-cards">
            {related.map((a) => (
              <Card project={a} key={a.slug} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
