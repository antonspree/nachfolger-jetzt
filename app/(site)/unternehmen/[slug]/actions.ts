"use server";

import { createClient } from "@/lib/supabase/server";

export async function recordListingView(listingId: string) {
  const supabase = createClient();
  const { error } = await supabase.rpc("increment_listing_views", {
    target: listingId,
  });
  if (error) {
    console.error("increment_listing_views", error);
  }
}
