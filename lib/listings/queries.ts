import { createClient } from "@/lib/supabase/server";
import { LISTINGS_PAGE_SIZE } from "@/lib/listings/pagination";
import type { ListingRow } from "@/types/database";

export type ListingFilters = {
  branches?: string[];
  states?: string[];
  employeeRanges?: string[];
  revenueRanges?: string[];
  handover?: string[];
  search?: string;
  sort?: "new" | "old" | "region";
};

function applyListingFilters(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  q: any,
  filters: ListingFilters,
) {
  if (filters.branches?.length) {
    q = q.in("branch", filters.branches);
  }
  if (filters.states?.length) {
    q = q.in("state", filters.states);
  }
  if (filters.employeeRanges?.length) {
    q = q.in("employee_range", filters.employeeRanges);
  }
  if (filters.revenueRanges?.length) {
    q = q.in("revenue_range", filters.revenueRanges);
  }
  if (filters.handover?.length) {
    q = q.in("handover_timeframe", filters.handover);
  }
  const s = filters.search?.trim();
  if (s) {
    const safe = s.replace(/[,%().]/g, " ").replace(/\s+/g, " ").trim();
    if (safe.length > 0) {
      const p = `%${safe}%`;
      q = q.ilike("business_name", p);
    }
  }
  return q;
}

export async function fetchLiveListings(
  filters: ListingFilters,
  limit: number,
): Promise<ListingRow[]> {
  const supabase = createClient();
  const take = Math.min(Math.max(LISTINGS_PAGE_SIZE, limit), 500);
  let q = supabase.from("listings").select("*").eq("status", "live");
  q = applyListingFilters(q, filters);
  const sort = filters.sort ?? "new";
  if (sort === "old") {
    q = q.order("created_at", { ascending: true });
  } else if (sort === "region") {
    q = q
      .order("state", { ascending: true })
      .order("city", { ascending: true });
  } else {
    q = q.order("created_at", { ascending: false });
  }
  q = q.range(0, take - 1);
  const { data, error } = await q;
  if (error) {
    console.error(error);
    return [];
  }
  return (data ?? []) as ListingRow[];
}

export async function countLiveListings(filters: ListingFilters): Promise<number> {
  const supabase = createClient();
  let q = supabase
    .from("listings")
    .select("id", { count: "exact", head: true })
    .eq("status", "live");
  q = applyListingFilters(q, filters);
  const { count, error } = await q;
  if (error) {
    console.error(error);
    return 0;
  }
  return count ?? 0;
}

export async function fetchListingBySlug(slug: string): Promise<ListingRow | null> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("listings")
    .select("*")
    .eq("slug", slug)
    .eq("status", "live")
    .maybeSingle();

  if (error) {
    console.error(error);
    return null;
  }
  return data as ListingRow | null;
}

export async function fetchRelatedListings(
  excludeId: string,
  state: string,
  limit = 3,
): Promise<ListingRow[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("listings")
    .select("*")
    .eq("status", "live")
    .neq("id", excludeId)
    .eq("state", state)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (!error && data && data.length > 0) {
    return data as ListingRow[];
  }

  const fallback = await supabase
    .from("listings")
    .select("*")
    .eq("status", "live")
    .neq("id", excludeId)
    .order("created_at", { ascending: false })
    .limit(limit);
  if (fallback.error) {
    console.error(fallback.error);
    return [];
  }
  return (fallback.data ?? []) as ListingRow[];
}

