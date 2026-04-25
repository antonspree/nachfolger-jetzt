"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { useCallback, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BRANCHES,
  EMPLOYEE_RANGES,
  GERMAN_STATES,
  HANDOVER_STAGES,
  REVENUE_RANGES,
} from "@/lib/constants";
import { LISTINGS_PAGE_SIZE } from "@/lib/listings/pagination";
import { buildListingQueryString } from "@/lib/listings/search-params";
import { cn } from "@/lib/utils";

function Chip({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "type-button rounded-full border px-3.5 py-1.5 text-sm transition-colors",
        active
          ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-white"
          : "border-[var(--color-border)] bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900",
      )}
    >
      {children}
    </button>
  );
}

function toggleInList(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
}

export function FilterBar() {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const [pending, start] = useTransition();

  const setParams = useCallback(
    (patch: Record<string, string | string[] | null | undefined>) => {
      const q = buildListingQueryString(
        new URLSearchParams(sp.toString()),
        { ...patch, limit: String(LISTINGS_PAGE_SIZE) },
      );
      start(() => {
        router.push(q ? `${pathname}?${q}` : pathname);
      });
    },
    [pathname, router, sp],
  );

  const branch = sp.getAll("branch");
  const state = sp.getAll("state");
  const emp = sp.getAll("emp");
  const rev = sp.getAll("rev");
  const time = sp.getAll("time");
  const q = sp.get("q") ?? "";
  const sort = sp.get("sort") ?? "new";

  const onSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const v = (fd.get("q") as string) ?? "";
    setParams({ q: v || null });
  };

  return (
    <div className="sticky top-14 z-40 border-b border-[var(--color-border)] bg-white/90 py-4 backdrop-blur-sm md:top-16">
      <div className="mx-auto flex max-w-edition flex-col gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-end lg:gap-4">
          <div className="min-w-[160px]">
            <p className="mb-1.5 text-sm font-medium text-zinc-500">Branche</p>
            <Select
              value={branch[0] ?? "all"}
              onValueChange={(v) => setParams({ branch: v === "all" ? null : v })}
            >
              <SelectTrigger className="h-11 rounded-full border-[var(--color-border)]">
                <SelectValue placeholder="Alle" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Alle</SelectItem>
                {BRANCHES.map((b) => (
                  <SelectItem key={b.id} value={b.id}>
                    {b.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="min-w-[200px]">
            <p className="mb-1.5 text-sm font-medium text-zinc-500">Region</p>
            <Select
              value={state[0] ?? "all"}
              onValueChange={(v) => setParams({ state: v === "all" ? null : v })}
            >
              <SelectTrigger className="h-11 rounded-full border-[var(--color-border)]">
                <SelectValue placeholder="Alle" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Alle</SelectItem>
                {GERMAN_STATES.map((s) => (
                  <SelectItem key={s.id} value={s.id}>
                    {s.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <p className="mb-1.5 text-sm font-medium text-zinc-500">Mitarbeiter</p>
            <div className="flex flex-wrap gap-2">
              {EMPLOYEE_RANGES.map((e) => (
                <Chip
                  key={e.id}
                  active={emp.includes(e.id)}
                  onClick={() =>
                    setParams({
                      emp: toggleInList(emp, e.id),
                    })
                  }
                >
                  {e.label}
                </Chip>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-1.5 text-sm font-medium text-zinc-500">Jahresumsatz</p>
            <div className="flex flex-wrap gap-2">
              {REVENUE_RANGES.map((r) => (
                <Chip
                  key={r.id}
                  active={rev.includes(r.id)}
                  onClick={() =>
                    setParams({
                      rev: toggleInList(rev, r.id),
                    })
                  }
                >
                  {r.label}
                </Chip>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-1.5 text-sm font-medium text-zinc-500">Zeitraum</p>
            <div className="flex flex-wrap gap-2">
              {HANDOVER_STAGES.map((h) => (
                <Chip
                  key={h.id}
                  active={time.includes(h.id)}
                  onClick={() =>
                    setParams({
                      time: toggleInList(time, h.id),
                    })
                  }
                >
                  {h.label}
                </Chip>
              ))}
            </div>
          </div>
          <div className="ml-auto flex w-full min-w-[200px] flex-col gap-2 sm:w-auto">
            <p className="text-sm font-medium text-zinc-500">Sortierung</p>
            <Select
              value={sort}
              onValueChange={(v) => setParams({ sort: v })}
            >
              <SelectTrigger className="h-11 rounded-full border-[var(--color-border)]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="new">Neueste</SelectItem>
                <SelectItem value="old">Älteste</SelectItem>
                <SelectItem value="region">Region A–Z</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <form onSubmit={onSearchSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <Search
              className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-muted)]"
              strokeWidth={1.5}
            />
            <Input
              name="q"
              defaultValue={q}
              placeholder="Bäckerei in Bayern …"
              className="h-11 rounded-full border-[var(--color-border)] pl-10"
            />
          </div>
          <Button type="submit" variant="default" className="h-11 shrink-0" disabled={pending}>
            Suchen
          </Button>
        </form>
      </div>
    </div>
  );
}
