import {
  BRANCHES,
  EMPLOYEE_RANGES,
  GERMAN_STATES,
  HANDOVER_STAGES,
  REVENUE_RANGES,
} from "@/lib/constants";

export function formatStateCode(code: string): string {
  return GERMAN_STATES.find((s) => s.id === code)?.label ?? code;
}

export function formatBranchId(id: string): string {
  return BRANCHES.find((b) => b.id === id)?.label ?? id;
}

export function formatEmployeeRange(id: string): string {
  return EMPLOYEE_RANGES.find((e) => e.id === id)?.label ?? id;
}

export function formatRevenueRange(id: string): string {
  return REVENUE_RANGES.find((r) => r.id === id)?.label ?? id;
}

export function formatHandover(id: string): string {
  return HANDOVER_STAGES.find((h) => h.id === id)?.label ?? id;
}
