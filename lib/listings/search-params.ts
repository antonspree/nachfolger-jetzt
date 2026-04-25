import { LISTINGS_PAGE_SIZE } from "@/lib/listings/pagination";
import type { ListingFilters } from "./queries";

function multi(param: string | string[] | undefined): string[] | undefined {
  if (!param) return undefined;
  const arr = Array.isArray(param) ? param : [param];
  const out = arr.filter(Boolean);
  return out.length ? out : undefined;
}

export function parseListingSearchParams(
  sp: Record<string, string | string[] | undefined>,
): { filters: ListingFilters; limit: number } {
  const def = String(LISTINGS_PAGE_SIZE);
  const raw = Number.parseInt(String(sp.limit ?? def), 10);
  const n = Number.isFinite(raw) && raw > 0 ? Math.min(raw, 500) : LISTINGS_PAGE_SIZE;
  const blocks = Math.max(1, Math.ceil(n / LISTINGS_PAGE_SIZE));
  const limit = Math.min(500, blocks * LISTINGS_PAGE_SIZE);
  return {
    filters: {
      branches: multi(sp.branch),
      states: multi(sp.state),
      employeeRanges: multi(sp.emp),
      revenueRanges: multi(sp.rev),
      handover: multi(sp.time),
      search: typeof sp.q === "string" ? sp.q : undefined,
      sort: (() => {
        const s = typeof sp.sort === "string" ? sp.sort : "new";
        if (s === "old" || s === "region") return s;
        return "new";
      })(),
    },
    limit,
  };
}

export function buildListingQueryString(
  current: URLSearchParams,
  patch: Record<string, string | string[] | null | undefined>,
): string {
  const next = new URLSearchParams(current.toString());
  for (const [k, v] of Object.entries(patch)) {
    next.delete(k);
    if (v == null) continue;
    if (Array.isArray(v)) {
      for (const item of v) {
        if (item) next.append(k, item);
      }
    } else {
      next.set(k, v);
    }
  }
  return next.toString();
}
