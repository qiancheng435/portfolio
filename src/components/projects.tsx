"use client";
import { ScrollingRow } from "./scrolling-row";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Star,
  ShoppingBasket,
  ChartNoAxesCombined,
  Workflow,
  Map as MapIcon,
  ChartColumn,
  ScanText,
  Blocks,
} from "lucide-react";
import { projects } from "@/data/projects";
import { type Project, web } from "@/types/portfolio";
import { useLanguage, Prose } from "./language";

const formatMonth = (language: string) =>
  new Intl.DateTimeFormat(language, {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
const dates = { en: formatMonth("en"), zh: formatMonth("zh") };
const icons = {
  retail: ShoppingBasket,
  finance: ChartNoAxesCombined,
  automation: Workflow,
  research: MapIcon,
  data: ChartColumn,
  ai: ScanText,
  code: Blocks,
};
export function ProjectIcon({ project: p }: { project: Project }) {
  const Icon = icons[p.icon];
  return (
    <span className={"tile " + p.icon}>
      <Icon size={27} strokeWidth={2.4} />
    </span>
  );
}
export function Details({ project: p }: { project: Project }) {
  const { tr, mode } = useLanguage();
  return (
    <div className="meta">
      <span>{tr(p.category)}</span>
      <span>{tr(p.role)}</span>
      <time dateTime={p.date}>
        {dates[mode].format(new Date(p.date + "-01T00:00:00Z"))}
      </time>
    </div>
  );
}
export function Actions({ project: p }: { project: Project }) {
  const { t } = useLanguage();
  return (
    <>
      {[
        ["GitHub", web(p.github)],
        [t("live"), web(p.live)],
      ].map(
        ([title, url]) =>
          url && (
            <a
              key={title}
              href={url}
              className="out"
              target="_blank"
              rel="noopener noreferrer"
            >
              {title}
              <ArrowUpRight size={13} />
            </a>
          ),
      )}
    </>
  );
}
export function Tags({ items }: { items: string[] }) {
  return (
    <div className="tags">
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  );
}
export function Card({ project: p }: { project: Project }) {
  const { t, tr } = useLanguage();
  return (
    <article className="card">
      <div className="card-heading">
        <ProjectIcon project={p} />
        <h3>
          <Prose value={p.title} />
        </h3>
        <div className="flags">
          {p.featured && (
            <span className="flag">
              <Star size={12} fill="currentColor" />
              {t("featured")}
            </span>
          )}
          {p.sample && <span className="sample">{t("demo")}</span>}
        </div>
      </div>
      <Details project={p} />
      <p>
        <Prose value={p.summary} />
      </p>
      <Tags items={p.tech} />
      <div className="card-actions">
        <Link
          className="stretched"
          href={"/projects/" + p.slug}
          aria-label={t("study") + " · " + tr(p.title)}
        >
          {t("study")}
          <ArrowRight size={14} />
        </Link>
        <Actions project={p} />
      </div>
    </article>
  );
}

export function Directory() {
  const { t } = useLanguage();
  return (
    <section id="projects">
      <ScrollingRow
        label={t("selected")}
        subtitle={t("subtitle")}
        nextLabel={t("nextProject")}
      >
        {projects.map((project) => (
          <Card key={project.slug} project={project} />
        ))}
      </ScrollingRow>
    </section>
  );
}
