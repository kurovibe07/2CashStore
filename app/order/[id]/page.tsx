import Link from "next/link";
import { CheckCircle2, Clock, Mail, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getOrder } from "@/lib/orders";
import { cn, formatDate, formatPrice } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const order = await getOrder(id);

  if (!order) {
    return (
      <div className="container-page py-20">
        <div className="mx-auto max-w-lg rounded-3xl border border-dashed border-border p-10 text-center">
          <h1 className="text-xl font-semibold">Order not found</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            We could not find order <span className="font-mono">{id}</span>. Order lookups
            are available for orders created by this store instance — contact support with your
            reference if you need a copy.
          </p>
          <Link href="/#catalogue" className={cn(buttonVariants(), "mt-6")}>
            Back to the catalogue
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-page py-10">
      <div className="mx-auto max-w-2xl">
        <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" /> Order received
              </span>
              <h1 className="mt-3 text-2xl font-semibold tracking-tight">
                Thanks, {order.customer.name.split(" ")[0] || "there"}.
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Reference <span className="font-mono font-medium text-foreground">{order.id}</span>{" "}
                · {formatDate(order.createdAt)}
              </p>
            </div>
            <Badge variant={order.source === "supabase" ? "success" : "accent"}>
              {order.source === "supabase" ? "Stored in Supabase" : "Stored locally"}
            </Badge>
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-2xl bg-secondary/70 p-4 text-sm">
            <Mail className="mt-0.5 h-4 w-4 text-violet-600" />
            <p className="text-muted-foreground">
              A receipt is prepared for{" "}
              <span className="font-medium text-foreground">{order.customer.email}</span>. Codes are
              released from inventory once payment clears.
            </p>
          </div>

          <ul className="mt-6 divide-y divide-border">
            {order.items.map((item) => (
              <li key={item.slug} className="flex items-start justify-between gap-4 py-3 text-sm">
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.brand} · {item.quantity} × {formatPrice(item.unitPrice)}
                  </p>
                </div>
                <p className="whitespace-nowrap font-medium">{formatPrice(item.lineTotal)}</p>
              </li>
            ))}
          </ul>

          <dl className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Items</dt>
              <dd>{order.itemCount}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Payment method</dt>
              <dd className="capitalize">{order.paymentMethod}</dd>
            </div>
            <div className="flex justify-between text-base font-semibold">
              <dt>Total</dt>
              <dd>{formatPrice(order.total)}</dd>
            </div>
          </dl>

          <div className="mt-6 grid gap-3 text-xs text-muted-foreground sm:grid-cols-3">
            <div className="flex items-center gap-2 rounded-xl border border-border p-3">
              <Clock className="h-4 w-4 text-violet-600" /> Delivery queued
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-border p-3">
              <ShieldCheck className="h-4 w-4 text-violet-600" /> Buyer protection
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-border p-3">
              <Mail className="h-4 w-4 text-violet-600" /> Receipt by email
            </div>
          </div>

          {order.customer.note ? (
            <p className="mt-4 rounded-xl bg-secondary/70 p-3 text-xs text-muted-foreground">
              Note: {order.customer.note}
            </p>
          ) : null}
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/#catalogue" className={buttonVariants({ variant: "outline" })}>
            Keep shopping
          </Link>
          <Link href="/admin" className={buttonVariants({ variant: "ghost" })}>
            View in admin
          </Link>
        </div>
      </div>
    </div>
  );
}
