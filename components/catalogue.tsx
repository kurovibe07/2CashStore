"use client";

import * as React from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import type { CatalogueSource, Product } from "@/lib/types";
import { cn } from "@/lib/utils";

type SortKey = "featured" | "price-asc" | "price-desc" | "rating";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "featured", label: "Featured" },
  { key: "price-asc", label: "Price: low to high" },
  { key: "price-desc", label: "Price: high to low" },
  { key: "rating", label: "Top rated" },
];

export function Catalogue({
  products,
  categories,
  source,
}: {
  products: Product[];
  categories: string[];
  source: CatalogueSource;
}) {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState("all");
  const [sort, setSort] = React.useState<SortKey>("featured");

  const visible = React.useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const matchesCategory = category === "all" || product.category === category;
      if (!matchesCategory) return false;
      if (!needle) return true;
      return [product.name, product.brand, product.category, product.summary, ...product.tags]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });

    const sorted = [...filtered];
    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      default:
        sorted.sort(
          (a, b) => Number(b.featured) - Number(a.featured) || b.reviewCount - a.reviewCount,
        );
    }
    return sorted;
  }, [products, query, category, sort]);

  const tabs = React.useMemo(() => ["all", ...categories], [categories]);

  return (
    <section id="catalogue" className="scroll-mt-20">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Browse the catalogue</h2>
            {source === "seed" ? (
              <Badge variant="warning" title="Connect Supabase to load live inventory">
                demo inventory
              </Badge>
            ) : (
              <Badge variant="success">live inventory</Badge>
            )}
          </div>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">
            {products.length} digital products, searchable by brand, category or keyword. Codes are
            delivered the moment an order is confirmed.
          </p>
        </div>

        <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-end lg:w-auto">
          <div className="w-full sm:w-72">
            <label
              htmlFor="catalogue-search"
              className="mb-1.5 block text-xs font-medium text-muted-foreground"
            >
              Search gift cards, games, software
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="catalogue-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search gift cards, games, software…"
                className="pl-9 pr-9"
                aria-label="Search products"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:bg-secondary"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : null}
            </div>
          </div>

          <div className="relative">
            <SlidersHorizontal className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as SortKey)}
              aria-label="Sort products"
              className="h-11 w-full appearance-none rounded-xl border border-input bg-background pl-9 pr-8 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-52"
            >
              {SORTS.map((option) => (
                <option key={option.key} value={option.key}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setCategory(tab)}
            aria-pressed={category === tab}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-sm transition",
              category === tab
                ? "border-transparent bg-foreground text-background"
                : "border-border bg-background text-muted-foreground hover:bg-secondary hover:text-foreground",
            )}
          >
            {tab === "all" ? "All products" : tab}
          </button>
        ))}
      </div>

      <p className="mt-4 text-xs text-muted-foreground" aria-live="polite">
        Showing {visible.length} of {products.length} products
        {query ? ` for “${query}”` : ""}
        {category !== "all" ? ` in ${category}` : ""}
      </p>

      {visible.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-border p-10 text-center">
          <p className="font-medium">No products match that search.</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try a brand name like “Steam”, or clear the filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
            className="mt-4 text-sm font-medium text-violet-600 hover:underline"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
