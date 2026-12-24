import { base, projectUrl } from "@/data/site";
import { documented } from "@/data/projects";
export const dynamic = "force-static";

export default function sitemap() {
  return [
    { url: base + "/" },
    ...documented.map((p) => ({ url: projectUrl(p.slug) })),
  ];
}
