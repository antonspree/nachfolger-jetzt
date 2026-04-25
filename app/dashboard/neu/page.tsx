import type { Metadata } from "next";
import { Container } from "@/components/container";
import { DisplayHeading } from "@/components/display-heading";
import { Eyebrow } from "@/components/eyebrow";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Neues Inserat",
  description: "Inserat Schritt für Schritt anlegen.",
};

export const dynamic = "force-dynamic";

export default async function DashboardNeuPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect("/anmelden?next=%2Fdashboard%2Fneu");
  }
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();
  if (profile?.role !== "owner") {
    redirect("/dashboard");
  }
  return (
    <Container className="section-y max-w-content">
      <Eyebrow>Schritt für Schritt</Eyebrow>
      <DisplayHeading as="h1" level="h1" italic className="mt-2">
        Neues Inserat
      </DisplayHeading>
      <p className="type-body mt-4 text-[var(--color-text-secondary)]">
        Der mehrstufige Erfassungs-Assistent wird als Nächstes umgesetzt — mit
        Textfeldern, Bild-Upload und Veröffentlichung. Hier erscheint Ihr
        Prozess.
      </p>
    </Container>
  );
}
