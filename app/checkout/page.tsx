"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowLeft, Bitcoin, CreditCard, Loader2, Wallet } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/lib/cart";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { cn, formatPrice } from "@/lib/utils";
import type { Order, PaymentMethod } from "@/lib/types";

const METHODS: { key: PaymentMethod; label: string; hint: string; icon: typeof CreditCard }[] = [
  { key: "card", label: "Card", hint: "Visa, Mastercard, Amex", icon: CreditCard },
  { key: "crypto", label: "Crypto", hint: "BTC, ETH, USDT", icon: Bitcoin },
  { key: "balance", label: "Store balance", hint: "CashStore credit", icon: Wallet },
];

export default function CheckoutPage() {
  const { items, ready, subtotal, count, clear } = useCart();
  const router = useRouter();
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [note, setNote] = React.useState("");
  const [method, setMethod] = React.useState<PaymentMethod>("card");
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          items: items.map((item) => ({ slug: item.slug, quantity: item.quantity })),
          customer: { name, email, note: note || undefined },
          paymentMethod: method,
        }),
      });

      const payload: { order?: Order; error?: string } = await response.json();
      if (!response.ok || !payload.order) {
        throw new Error(payload.error ?? "Checkout failed. Please try again.");
      }

      clear();
      toast.success(`Order ${payload.order.id} created`);
      router.push(`/order/${payload.order.id}`);
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : "Checkout failed";
      setError(message);
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  }

  if (ready && items.length === 0) {
    return (
      <div className="container-page py-20">
        <div className="mx-auto max-w-md rounded-3xl border border-dashed border-border p-10 text-center">
          <h1 className="text-xl font-semibold">Nothing to check out yet</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Add a product to your cart, then come back to complete the order.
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
      <Link
        href="/cart"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to cart
      </Link>

      <h1 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">Checkout</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Guest checkout — no account needed. Delivery details are used for the order receipt only.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <section className="rounded-2xl border border-border bg-card p-5">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Delivery details
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="mb-1.5 block font-medium">Full name</span>
                <Input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                  minLength={2}
                  maxLength={80}
                  autoComplete="name"
                  placeholder="Alex Mercer"
                />
              </label>
              <label className="block text-sm">
                <span className="mb-1.5 block font-medium">Email</span>
                <Input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  autoComplete="email"
                  placeholder="alex@example.com"
                />
              </label>
            </div>
            <label className="mt-4 block text-sm">
              <span className="mb-1.5 block font-medium">
                Order note <span className="text-muted-foreground">(optional)</span>
              </span>
              <Textarea
                value={note}
                onChange={(event) => setNote(event.target.value)}
                maxLength={500}
                placeholder="Region or platform details for the code"
              />
            </label>
          </section>

          <section className="rounded-2xl border border-border bg-card p-5">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Payment method
            </h2>
            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              {METHODS.map((option) => {
                const Icon = option.icon;
                const active = method === option.key;
                return (
                  <button
                    key={option.key}
                    type="button"
                    onClick={() => setMethod(option.key)}
                    aria-pressed={active}
                    className={cn(
                      "flex flex-col items-start gap-1 rounded-xl border p-3 text-left text-sm transition",
                      active
                        ? "border-violet-500 bg-accent ring-1 ring-violet-500"
                        : "border-border hover:bg-secondary",
                    )}
                  >
                    <Icon className="h-4 w-4 text-violet-600" />
                    <span className="font-medium">{option.label}</span>
                    <span className="text-xs text-muted-foreground">{option.hint}</span>
                  </button>
                );
              })}
            </div>
            <p className="mt-4 rounded-xl bg-amber-50 p-3 text-xs text-amber-800">
              This storefront records the order but is not connected to a live payment processor —
              no card details are collected or charged.
            </p>
          </section>
        </div>

        <aside className="h-fit rounded-2xl border border-border bg-card p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Order summary
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {items.map((item) => (
              <li key={item.slug} className="flex justify-between gap-3">
                <span className="min-w-0 truncate text-muted-foreground">
                  {item.quantity}× {item.name}
                </span>
                <span className="whitespace-nowrap">{formatPrice(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-border pt-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Items</dt>
              <dd>{count}</dd>
            </div>
            <div className="flex justify-between text-base font-semibold">
              <dt>Total</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
          </dl>

          {error ? (
            <p className="mt-4 flex items-start gap-2 rounded-xl bg-destructive/10 p-3 text-xs text-destructive">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              {error}
            </p>
          ) : null}

          <Button type="submit" size="lg" className="mt-5 w-full" disabled={submitting || items.length === 0}>
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            {submitting ? "Placing order…" : `Pay ${formatPrice(subtotal)}`}
          </Button>

          <p className="mt-3 text-center text-xs text-muted-foreground">
            Totals are verified against the server catalogue before the order is created.
          </p>
        </aside>
      </form>
    </div>
  );
}
