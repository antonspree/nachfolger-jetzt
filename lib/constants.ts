/** German UI copy maps for filters and forms. Code identifiers stay English. */

export const BRANCHES = [
  { id: "handwerk", label: "Handwerk" },
  { id: "gastronomie", label: "Gastronomie" },
  { id: "einzelhandel", label: "Einzelhandel" },
  { id: "dienstleistung", label: "Dienstleistung" },
  { id: "produktion", label: "Produktion" },
  { id: "gesundheit", label: "Gesundheit" },
  { id: "sonstige", label: "Sonstige" },
] as const;

export const GERMAN_STATES = [
  { id: "BW", label: "Baden-Württemberg" },
  { id: "BY", label: "Bayern" },
  { id: "BE", label: "Berlin" },
  { id: "BB", label: "Brandenburg" },
  { id: "HB", label: "Bremen" },
  { id: "HH", label: "Hamburg" },
  { id: "HE", label: "Hessen" },
  { id: "MV", label: "Mecklenburg-Vorpommern" },
  { id: "NI", label: "Niedersachsen" },
  { id: "NW", label: "Nordrhein-Westfalen" },
  { id: "RP", label: "Rheinland-Pfalz" },
  { id: "SL", label: "Saarland" },
  { id: "SN", label: "Sachsen" },
  { id: "ST", label: "Sachsen-Anhalt" },
  { id: "SH", label: "Schleswig-Holstein" },
  { id: "TH", label: "Thüringen" },
] as const;

export const EMPLOYEE_RANGES = [
  { id: "1-5", label: "1–5" },
  { id: "6-10", label: "6–10" },
  { id: "11-20", label: "11–20" },
] as const;

export const REVENUE_RANGES = [
  { id: "lt250k", label: "bis 250.000 €" },
  { id: "250k-1m", label: "250.000 – 1 Mio. €" },
  { id: "1m-5m", label: "1 – 5 Mio. €" },
  { id: "gt5m", label: "über 5 Mio. €" },
] as const;

export const HANDOVER_STAGES = [
  { id: "now", label: "Sofort" },
  { id: "1y", label: "In 1 Jahr" },
  { id: "2y_plus", label: "In 2+ Jahren" },
] as const;

export function stateLabelById(id: string): string {
  return GERMAN_STATES.find((s) => s.id === id)?.label ?? id;
}

export function branchLabelById(id: string): string {
  return BRANCHES.find((b) => b.id === id)?.label ?? id;
}
