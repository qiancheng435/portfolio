import { Home } from "@/components/home";
import { profile } from "@/data/profile";
import { web } from "@/types/portfolio";
import { base } from "@/data/site";
export default function Page() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name.en,
    alternateName: profile.name.zh,
    url: base,
    sameAs: [
      web(profile.github),
      web(profile.tableau),
      web(profile.kaggle),
      web(profile.linkedin),
    ].filter(Boolean),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replace(/</g, "\\u003c"),
        }}
      />
      <Home />
    </>
  );
}
