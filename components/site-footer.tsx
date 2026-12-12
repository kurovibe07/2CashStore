import Link from "next/link";
import { Zap } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border bg-secondary/40">
      <div className="container-page grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-semibold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 text-white">
              <Zap className="h-4 w-4" />
            </span>
            CashStore
          </div>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            Instant digital goods — gift cards, game credits and subscriptions, delivered in
            seconds.
          </p>
        </div>

        <div className="text-sm">
          <p className="font-medium">Shop</p>
          <ul className="mt-3 space-y-2 text-muted-foreground">
            <li><Link href="/#catalogue" className="hover:text-foreground">All products</Link></li>
            <li><Link href="/cart" className="hover:text-foreground">Your cart</Link></li>
            <li><Link href="/admin" className="hover:text-foreground">Order admin</Link></li>
          </ul>
        </div>

        <div className="text-sm">
          <p className="font-medium">Support</p>
          <ul className="mt-3 space-y-2 text-muted-foreground">
            <li>24/7 chat response</li>
            <li>Instant replacement on invalid codes</li>
            <li>support@cashstore.example</li>
          </ul>
        </div>

        <div className="text-sm">
          <p className="font-medium">Payments</p>
          <ul className="mt-3 space-y-2 text-muted-foreground">
            <li>Card, crypto and store balance</li>
            <li>Prices shown in USD</li>
            <li>Taxes included where applicable</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/70 py-5">
        <div className="container-page flex flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} CashStore. Demo storefront.</p>
          <p>Checkout is not connected to a live payment processor.</p>
        </div>
      </div>
    </footer>
  );
}
