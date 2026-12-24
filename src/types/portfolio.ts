export type Text = { en: string; zh: string };
export const pair = (en: string, zh: string): Text => ({ en, zh });
export type Mode = "en" | "zh";
export type Profile = {
  name: Text;
  initials: string;
  specialty: Text;
  intro: Text;
  about: Text;
  focus: Text;
  email?: string;
  tableau?: string;
  kaggle?: string;
  workModes?: Text;
  github?: string;
  linkedin?: string;
  resume?: string;
  location?: Text;
  available?: boolean;
};
export type Section =
  | "overview"
  | "problem"
  | "objectives"
  | "responsibilities"
  | "approach"
  | "architecture"
  | "implementation"
  | "results"
  | "challenges"
  | "lessons";
export type Project = {
  slug: string;
  title: Text;
  summary: Text;
  date: string;
  category: Text;
  industry: Text;
  role: Text;
  icon:
    "retail" | "ai" | "finance" | "code" | "automation" | "research" | "data";
  tech: string[];
  featured?: boolean;
  sample?: boolean;
  github?: string;
  live?: string;
  openSource?: boolean;
  sections: Partial<Record<Section, Text>>;
  images?: { path: string; alt: Text }[];
  metrics?: { value: number; label: Text }[];
};
export type Experience = {
  company: Text;
  position: Text;
  location?: Text;
  dates: Text;
  bullets: Text[];
  skills?: string[];
  projects?: string[];
};
export type Course = { code: string; name: Text; url: string };
export type Education = {
  university: Text;
  logo?: string;
  degree: Text;
  major?: Text;
  graduation?: Text;
  location?: Text;
  honors?: Text;
  gpa?: string;
  coursework?: Course[];
  previewCodes?: string[];
};
export type Certification = {
  name: Text;
  issuer?: string;
  date?: string;
  url?: string;
};
export type SkillGroup = { name: Text; skills: (string | Text)[] };
export function web(url?: string) {
  if (!url) return;
  try {
    const parsed = new URL(url);
    if (
      ["https:", "http:"].includes(parsed.protocol) &&
      !parsed.username &&
      !parsed.password
    )
      return parsed.href;
  } catch {
    return;
  }
}
