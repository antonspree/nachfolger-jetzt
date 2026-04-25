import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";
import { NavigationProgress } from "@/components/navigation-progress";
import { CookieBar } from "@/components/cookie-bar";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "nachfolger.jetzt",
    template: "%s | nachfolger.jetzt",
  },
  description:
    "Lebenswerke finden Nachfolger. Eine moderne Plattform für Unternehmensnachfolge in Deutschland — klar, schnell, vertrauensvoll.",
  metadataBase: new URL("https://nachfolger.jetzt"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={cn(sans.variable, "font-sans antialiased")}
    >
      <body className="min-h-dvh bg-[var(--color-bg)] text-[var(--color-text)]">
        <NavigationProgress />
        {children}
        <CookieBar />
        <Toaster
          position="top-center"
          toastOptions={{ className: "rounded-xl border border-zinc-200" }}
        />
      </body>
    </html>
  );
}
