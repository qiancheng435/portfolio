"use client";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { documented } from "@/data/projects";
import type { SkillGroup } from "@/types/portfolio";
import { useLanguage } from "./language";
import { ScrollingRow } from "./scrolling-row";

export function SkillCarousel({ groups }: { groups: SkillGroup[] }) {
  const { t, tr } = useLanguage();
  return (
    <section className="block-section" id="skills">
      <ScrollingRow label={t("expertise")} nextLabel={t("nextSkills")}>
        {groups.map((group) => (
          <article className="panel" key={group.name.en}>
            <h3>{tr(group.name)}</h3>
            <div className="tags">
              {group.skills.map((skill) => {
                const name = typeof skill === "string" ? skill : tr(skill);
                const project = documented.find((p) =>
                  p.tech.includes(typeof skill === "string" ? skill : skill.en),
                );
                return project ? (
                  <Link
                    key={name}
                    title={tr(project.title)}
                    href={"/projects/" + project.slug}
                  >
                    {name}
                    <ArrowUpRight size={12} />
                  </Link>
                ) : (
                  <span key={name}>{name}</span>
                );
              })}
            </div>
          </article>
        ))}
      </ScrollingRow>
    </section>
  );
}
