"use client";

import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/lib/cart";
import { Button, buttonVariants } from "@/components/ui/button";
import { ProductVisual } from "@/components/product-visual";
import { cn, formatPrice } from "@/lib/utils";
import type { IconKey } from "@/lib/types";

export default function CartPage() {
  const { items, ready, subtotal, count, setQuantity, remove, clear } = useCart();

  if (!ready) {
    return (
      <div className="container-page py-20 text-center text-sm text-muted-foreground">
        Loading your cart…
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container-page py-20">
        <div className="mx-auto max-w-md rounded-3xl border border-dashed border-border p-10 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary">
            <ShoppingBag className="h-6 w-6 text-muted-foreground" />
          </span>
          <h1 className="mt-4 text-xl font-semibold">Your cart is empty</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Browse the catalogue and add a gift card, game credit or subscription to get started.
          </p>
          <Link href="/#catalogue" className={cn(buttonVariants(), "mt-6")}>
            Browse catalogue
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-page py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Your cart</h1>
        <button
          type="button"
          onClick={clear}
          className="text-sm text-muted-foreground transition hover:text-destructive"
        >
          Clear cart
        </button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <ul className="space-y-3">
          {items.map((item) => (
            <li
              key={item.slug}
              className="flex flex-wrap items-center gap-4 rounded-2xl border border-border bg-card p-4"
            >
              <ProductVisual
                icon={item.icon as IconKey}
                accent={item.accent}
                brand={item.brand || item.name}
                size="sm"
              />
              <div className="min-w-0 flex-1">
                <Link
                  href={`/product/${item.slug}`}
                  className="block truncate text-sm font-medium hover:text-violet-600"
                >
                  {item.name}
                </Link>
                <p className="text-xs text-muted-foreground">
                  {formatPrice(item.price)} each
                  {item.brand ? ` · ${item.brand}` : ""}
                </p>
              </div>

              <div className="flex items-center rounded-full border border-border">
                <button
                  type="button"
                  onClick={() => setQuantity(item.slug, item.quantity - 1)}
                  className="flex h-9 w-9 items-center justify-center rounded-l-full text-muted-foreground transition hover:bg-secondary"
                  aria-label={`Decrease quantity of ${item.name}`}
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(item.slug, item.quantity + 1)}
                  className="flex h-9 w-9 items-center justify-center rounded-r-full text-muted-foreground transition hover:bg-secondary"
                  aria-label={`Increase quantity of ${item.name}`}
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="w-20 text-right text-sm font-semibold">
                {formatPrice(item.price * item.quantity)}
              </div>

              <button
                type="button"
                onClick={() => remove(item.slug)}
                className="rounded-full p-2 text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
                aria-label={`Remove ${item.name}`}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-2xl border border-border bg-card p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Order summary
          </h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Items</dt>
              <dd>{count}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Delivery</dt>
              <dd className="text-emerald-600">Instant</dd>
            </div>
            <div className="flex justify-between border-t border-border pt-3 text-base font-semibold">
              <dt>Total</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
          </dl>

          <Link href="/checkout" className={cn(buttonVariants({ size: "lg" }), "mt-5 w-full")}>
            Checkout
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="/#catalogue"
            className="mt-3 block text-center text-xs text-muted-foreground hover:text-foreground"
          >
            Continue shopping
          </Link>

          <p className="mt-4 rounded-xl bg-secondary/70 p-3 text-xs text-muted-foreground">
            Prices are recalculated on the server at checkout using the current catalogue.
          </p>
        </aside>
      </div>
    </div>
  );
}
