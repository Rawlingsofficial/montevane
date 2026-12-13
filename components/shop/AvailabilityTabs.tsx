import Link from "next/link";

import { queryString, type ListingQuery } from "@/lib/catalog/filters";

type Option = { value: string; count: number };

/**
 * All · In stock · To order, above the products on every listing that has
 * both, so visitors see the split at a glance (the same filter is also in the
 * Filters panel). Links keep the visitor's other filters and sort.
 */
export function AvailabilityTabs({
  basePath,
  query,
  options,
  labels,
}: {
  basePath: string;
  query: ListingQuery;
  options: Option[] | undefined;
  labels: { all: string; in_stock: string; pre_order: string; note: string };
}) {
  const count = (v: string) => options?.find((o) => o.value === v)?.count ?? 0;
  const inStock = count("in_stock");
  const toOrder = count("pre_order");
  if (!inStock || !toOrder) return null;

  const picked = query.filters.availability ?? [];
  const active = picked.length === 1 ? picked[0] : "all";
  const href = (value: string | null) => {
    const filters = { ...query.filters };
    if (value) filters.availability = [value];
    else delete filters.availability;
    return `${basePath}${queryString({ ...query, filters })}`;
  };

  const tabs = [
    { key: "all", label: labels.all, count: inStock + toOrder, href: href(null) },
    { key: "in_stock", label: labels.in_stock, count: inStock, href: href("in_stock") },
    { key: "pre_order", label: labels.pre_order, count: toOrder, href: href("pre_order") },
  ];

  return (
    <div className="mb-6">
      <nav aria-label={labels.note} className="flex gap-1.5 overflow-x-auto">
        {tabs.map((tab) => {
          const on = tab.key === active;
          return (
            <Link
              key={tab.key}
              href={tab.href}
              aria-current={on ? "page" : undefined}
              rel="nofollow"
              className={`shrink-0 border px-3 py-2 text-xs tracking-[0.1em] whitespace-nowrap uppercase transition-colors ${
                on ? "border-foreground bg-foreground text-white" : "border-border hover:border-foreground"
              }`}
            >
              {tab.label} <span className={on ? "text-white/70" : "text-muted-foreground"}>({tab.count})</span>
            </Link>
          );
        })}
      </nav>
      <p className="mt-2 text-xs text-muted-foreground">{labels.note}</p>
    </div>
  );
}
