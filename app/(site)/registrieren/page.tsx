import type { Metadata } from "next";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Registrieren",
  description:
    "Konto anlegen — als Inhaberin oder Inhaber oder als suchende Person.",
};

export default function RegistrierenPage({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const next =
    typeof searchParams.next === "string" ? searchParams.next : undefined;
  const raw = searchParams.role;
  const r = typeof raw === "string" && raw === "owner" ? "owner" : "buyer";
  return <RegisterForm next={next} initialRole={r} />;
}
