import type { Metadata } from "next";
import { Container } from "@/components/container";
import { DisplayHeading } from "@/components/display-heading";
import { Eyebrow } from "@/components/eyebrow";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Ihr übersichtlicher Bereich.",
};

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect("/anmelden?next=%2Fdashboard");
  }
  const { data: profile } = await supabase
    .from("profiles")
    .select("role, display_name")
    .eq("id", user.id)
    .maybeSingle();

  const role = profile?.role === "owner" ? "Inhaberin / Inhaber" : "Suchende/r";

  return (
    <Container className="section-y max-w-content">
      <Eyebrow>Willkommen</Eyebrow>
      <DisplayHeading as="h1" level="h1" italic className="mt-2">
        Dashboard
      </DisplayHeading>
      <p className="type-body mt-4 text-[var(--color-text-secondary)]">
        {profile?.display_name
          ? `Gut zu sehen, ${profile.display_name}.`
          : "Gut, dass Sie da sind."}{" "}
        Ihre Rolle: {role}. Die nächsten Schritte füllen wir als Nächstes
        inhaltlich aus — inserieren, Inserat bearbeiten, Anfragen.
      </p>
      {profile?.role === "owner" ? (
        <p className="type-body mt-6">
          <Link
            href="/dashboard/neu"
            className={buttonVariants({ variant: "default" })}
          >
            Neues Inserat
          </Link>
        </p>
      ) : null}
    </Container>
  );
}
