import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Anmelden",
  description: "Bei nachfolger.jetzt anmelden — E-Mail und Passwort.",
};

export default function AnmeldenPage({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const next =
    typeof searchParams.next === "string" ? searchParams.next : undefined;
  return <LoginForm next={next} />;
}
