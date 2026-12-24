import { base, projectUrl } from "@/data/site";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { Study } from "@/components/study";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
async function lookup({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await lookup(props);
  const title = (p.sample ? "Demo · " : "") + p.title.en;
  const description = p.summary.en;
  const url = projectUrl(p.slug);
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: p.sample ? { index: false } : undefined,
    openGraph: {
      title,
      description,
      url,
      type: "article",
      images: p.images?.map((i) => base + i.path),
    },
  };
}
export default async function Page(props: Props) {
  return <Study project={await lookup(props)} />;
}
