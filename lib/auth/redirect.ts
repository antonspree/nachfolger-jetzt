/** Accept only same-app relative paths (open redirect hardening). */
export function safeAuthRedirect(
  next: string | null | undefined,
  fallback: string,
): string {
  if (typeof next !== "string" || next.length < 1) return fallback;
  if (!next.startsWith("/") || next.startsWith("//")) return fallback;
  if (next.includes("\0") || next.includes("://")) return fallback;
  return next;
}
