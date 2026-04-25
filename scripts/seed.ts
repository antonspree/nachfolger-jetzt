/**
 * Seed script: creates dev owner (if missing) and inserts 8 live listings.
 * Run: pnpm seed
 * Requires: SUPABASE_SERVICE_ROLE_KEY, NEXT_PUBLIC_SUPABASE_URL, SEED_OWNER_EMAIL (optional)
 */
import "dotenv/config";
import { createClient } from "@supabase/supabase-js";
import { SEED_LISTINGS } from "../lib/seed/seed-listings";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const ownerEmail = process.env.SEED_OWNER_EMAIL ?? "seed-owner@nachfolger.jetzt";

if (!url || !serviceKey) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
  process.exit(1);
}

const admin = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function main() {
  let userId: string;

  const { data: existing } = await admin.auth.admin.listUsers();
  const found = existing?.users?.find((u) => u.email === ownerEmail);
  if (found) {
    userId = found.id;
    await admin.from("profiles").upsert({
      id: userId,
      role: "owner",
      display_name: "Seed-Inhaber",
    });
  } else {
    const { data: created, error: createErr } = await admin.auth.admin.createUser({
      email: ownerEmail,
      password: process.env.SEED_OWNER_PASSWORD ?? "SeedOwner!ChangeMe1",
      email_confirm: true,
      user_metadata: { role: "owner", display_name: "Seed-Inhaber" },
    });
    if (createErr || !created.user) {
      console.error(createErr);
      process.exit(1);
    }
    userId = created.user.id;
    await admin.from("profiles").upsert({
      id: userId,
      role: "owner",
      display_name: "Seed-Inhaber",
    });
  }

  for (const row of SEED_LISTINGS) {
    const { error } = await admin.from("listings").upsert(
      {
        slug: row.slug,
        owner_id: userId,
        business_name: row.business_name,
        branch: row.branch,
        state: row.state,
        city: row.city,
        founded_year: row.founded_year,
        employee_range: row.employee_range,
        revenue_range: row.revenue_range,
        handover_timeframe: row.handover_timeframe,
        teaser: row.teaser,
        story: row.story,
        successor_wishes: row.successor_wishes,
        hero_image_url: row.hero_image_url,
        gallery_image_urls: row.gallery_image_urls,
        display_mode: row.display_mode,
        status: row.status,
      },
      { onConflict: "slug" },
    );
    if (error) {
      console.error("Listing", row.slug, error);
      process.exit(1);
    }
  }

  console.log("Seed OK:", SEED_LISTINGS.length, "listings for", ownerEmail);
}

main();
