import { Resend } from "resend";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { createClient as createServiceClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

const bodySchema = z.object({
  listingId: z.string().uuid(),
  message: z.string().min(20).max(1500),
});

export async function POST(request: Request) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return new NextResponse("Nicht angemeldet", { status: 401 });
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();
  if (profile?.role !== "buyer") {
    return new NextResponse("Nur für Nachfolger:innen", { status: 403 });
  }

  const json = await request.json();
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return new NextResponse("Ungültige Daten", { status: 400 });
  }

  const { listingId, message } = parsed.data;
  const { data: listing, error: le } = await supabase
    .from("listings")
    .select("id, owner_id, business_name, status")
    .eq("id", listingId)
    .eq("status", "live")
    .maybeSingle();
  if (le || !listing) {
    return new NextResponse("Inserat nicht gefunden", { status: 404 });
  }

  const { error: insErr } = await supabase.from("inquiries").insert({
    listing_id: listingId,
    buyer_id: user.id,
    message,
  });
  if (insErr) {
    console.error(insErr);
    return new NextResponse("Speichern fehlgeschlagen", { status: 500 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (url && key && process.env.RESEND_API_KEY) {
    const service = createServiceClient(url, key, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
    const { data: ownerData } = await service.auth.admin.getUserById(
      listing.owner_id,
    );
    const to = ownerData?.user?.email;
    const from = process.env.RESEND_FROM;
    if (to && from) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://nachfolger.jetzt";
      await resend.emails.send({
        from,
        to,
        subject: `Neue Anfrage zu ${listing.business_name}`,
        text: `Eine Anfrage ist eingegangen.\n\n${message}\n\nAnfragen: ${appUrl}/dashboard/anfragen`,
      });
    }
  }

  return NextResponse.json({ ok: true });
}
