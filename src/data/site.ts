const prefix = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const base =
  new URL(
    process.env.SITE_URL ||
      (prefix
        ? "https://qiancheng435.github.io"
        : process.env.VERCEL_PROJECT_PRODUCTION_URL
          ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
          : "http://localhost:3000"),
  ).origin + prefix;

export const projectUrl = (slug: string) =>
  base + "/projects/" + slug + (prefix ? "/" : "");
