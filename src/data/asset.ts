// Next Link adds the base path automatically. Public files need it explicitly.
export function asset(path: string) {
  return path.startsWith("/")
    ? (process.env.NEXT_PUBLIC_BASE_PATH || "") + path
    : path;
}
