"use client";

import { useState } from "react";
import Image from "next/image";
import type { Action, CatalogItem } from "@/lib/catalog";
import type { Dictionary } from "@/lib/dictionaries";

type Filter = "all" | Action;
const FILTERS: Filter[] = ["all", "semi", "pump", "ou"];

export function CatalogGrid({
  items,
  t,
}: {
  items: CatalogItem[];
  t: Dictionary["catalog"];
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const visible =
    filter === "all" ? items : items.filter((p) => p.action === filter);

  return (
    <>
      <div
        role="group"
        aria-label={t.heading}
        className="mt-12 flex flex-wrap gap-2"
      >
        {FILTERS.map((f) => {
          const count =
            f === "all"
              ? items.length
              : items.filter((p) => p.action === f).length;
          const active = f === filter;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f)}
              className={`border px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                active
                  ? "border-brass bg-brass text-ink"
                  : "border-hairline text-paper/70 hover:border-brass/60 hover:text-paper"
              }`}
            >
              {t.filters[f]}
              <span
                className={`ml-2 tabular-nums ${active ? "text-ink/60" : "text-muted"}`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((p) => (
          <li
            key={p.id}
            className="group flex flex-col border border-hairline bg-ink-3 transition-colors duration-500 hover:border-brass/40"
          >
            {/* Product stage: studio photos are on white, so give them a
                paper backdrop and multiply the white away into it. */}
            <div className="relative aspect-[16/8] overflow-hidden bg-paper">
              <Image
                src={p.image}
                alt={`AKDAŞ ${p.model}`}
                fill
                sizes="(min-width: 1280px) 30vw, (min-width: 768px) 46vw, 92vw"
                className="object-contain p-6 mix-blend-multiply transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <span className="absolute left-4 top-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/55">
                {t.actionNames[p.action]}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6 md:p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
                {t.maker}
              </p>
              <div className="mt-2 flex items-baseline justify-between gap-4">
                <h3 className="t-tile font-display font-medium uppercase">
                  {p.model}
                </h3>
                <p className="shrink-0 font-display text-xl font-medium text-brass">
                  {p.price}
                </p>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-paper/70">
                {p.desc}
              </p>

              <dl className="mt-6 divide-y divide-hairline border-y border-hairline text-[13px]">
                <SpecRow label={t.specs.barrel} value={p.barrels} />
                {p.capacity && (
                  <SpecRow label={t.specs.capacity} value={p.capacity} />
                )}
                <SpecRow label={t.specs.finish} value={p.finish} />
                {p.purpose && (
                  <SpecRow label={t.specs.purpose} value={p.purpose} />
                )}
              </dl>

              <a
                href="#contacts"
                className="group/cta mt-auto inline-flex items-center gap-3 self-start pt-6 text-[12px] font-bold uppercase tracking-[0.14em] text-brass transition-colors hover:text-brass-bright"
              >
                {t.cta}
                <span className="transition-transform duration-300 group-hover/cta:translate-x-1">
                  &rarr;
                </span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 py-2.5">
      <dt className="text-muted">{label}</dt>
      <dd className="text-paper/90">{value}</dd>
    </div>
  );
}
