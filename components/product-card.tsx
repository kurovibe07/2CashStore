"use client";

import Link from "next/link";
import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { ProductVisual } from "@/components/product-visual";
import type { Product } from "@/lib/types";
import { cn, discountPercent, formatPrice } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const discount = discountPercent(product.price, product.compareAtPrice);
  const soldOut = product.stock <= 0;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm card-hover">
      <Link href={`/product/${product.slug}`} className="block p-4">
        <div className="relative flex items-center justify-center rounded-xl bg-secondary/60 p-6">
          <ProductVisual icon={product.icon} accent={product.accent} brand={product.brand} size="lg" />
          {discount > 0 ? (
            <span className="absolute left-2 top-2 rounded-full bg-rose-600 px-2 py-0.5 text-[11px] font-semibold text-white">
              -{discount}%
            </span>
          ) : null}
          {soldOut ? (
            <span className="absolute right-2 top-2 rounded-full bg-slate-900/80 px-2 py-0.5 text-[11px] font-semibold text-white">
              Sold out
            </span>
          ) : null}
        </div>

        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {product.brand}
            </p>
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {product.rating.toFixed(1)}
              <span className="text-muted-foreground/70">({product.reviewCount.toLocaleString()})</span>
            </span>
          </div>

          <h3 className="line-clamp-2 text-sm font-semibold leading-snug transition group-hover:text-violet-600">
            {product.name}
          </h3>
          <p className="line-clamp-2 text-xs text-muted-foreground">{product.summary}</p>

          <div className="flex flex-wrap items-baseline gap-2 pt-1">
            <span className="text-lg font-semibold tracking-tight">{formatPrice(product.price)}</span>
            {product.compareAtPrice && product.compareAtPrice > product.price ? (
              <span className="text-xs text-muted-foreground line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            ) : null}
          </div>
        </div>
      </Link>

      <div className="mt-auto flex items-center justify-between gap-2 border-t border-border/70 px-4 py-3">
        <Badge variant={product.delivery === "instant" ? "success" : "accent"}>
          {product.delivery === "instant" ? "Instant delivery" : "Email delivery"}
        </Badge>
        <AddToCartButton product={product} size="sm" className={cn(soldOut && "pointer-events-none opacity-50")} />
      </div>
    </article>
  );
}
