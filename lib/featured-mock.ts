/** Mock data for landing featured strip (also aligned with seed businesses). */
export const featuredListings = [
  {
    slug: "buchbinderei-hartmann-leipzig",
    imageUrl:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Buchbindearbeit und Papier in einer Werkstatt",
    locationLine: "Leipzig · Buchbinderei",
    title: "Buchbinderei Hartmann",
    teaser: "Seit 1962. Ein Betrieb, der Papierschnitte und Faden kennt, bevor alles schnell ist.",
  },
  {
    slug: "dr-wagner-zahnarztpraxis-tuebingen",
    imageUrl:
      "https://images.unsplash.com/photo-1629909613654-28e377c3b0db?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Ruhig bearbeiteter Behandlungsraum in einer Zahnarztpraxis",
    locationLine: "Tübingen · Gesundheit",
    title: "Dr. Wagner Zahnarztpraxis",
    teaser: "Die Übergabe steht 2026 an. Sorgfalt bleibt, weil jede Behandlung ein Verhältnis ist.",
  },
  {
    slug: "schreinerei-am-bach-allgaeu",
    imageUrl:
      "https://images.unsplash.com/photo-1504148455328-c376907d0814?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Werkstatt mit Holz und Werkzeugen",
    locationLine: "Allgäu · Schreinerei",
    title: "Schreinerei am Bach",
    teaser: "Drei Generationen, ein Bachlauf, viele Projekte. Nun sucht der Betrieb die nächste Stunde.",
  },
] as const;
