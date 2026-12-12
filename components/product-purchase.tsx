"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Minus, Plus } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/types";

export function ProductPurchase({ product }: { product: Product }) {
  const { add } = useCart();
  const router = useRouter();
  const [quantity, setQuantity] = React.useState(1);
  const soldOut = product.stock <= 0;
  const max = Math.max(1, Math.min(10, product.stock));

  const line = {
    slug: product.slug,
    name: product.name,
    brand: product.brand,
    price: product.price,
    accent: product.accent,
    icon: product.icon,
  };

  return (
    <div className="mt-6 rounded-2xl border border-border bg-card p-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center rounded-full border border-border">
          <button
            type="button"
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            className="flex h-10 w-10 items-center justify-center rounded-l-full text-muted-foreground transition hover:bg-secondary disabled:opacity-40"
            disabled={quantity <= 1 || soldOut}
            aria-label="Decrease quantity"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-10 text-center text-sm font-medium" aria-live="polite">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((value) => Math.min(max, value + 1))}
            className="flex h-10 w-10 items-center justify-center rounded-r-full text-muted-foreground transition hover:bg-secondary disabled:opacity-40"
            disabled={quantity >= max || soldOut}
            aria-label="Increase quantity"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <Button
          size="lg"
          className="flex-1"
          disabled={soldOut}
          onClick={() => {
            add(line, quantity);
            toast.success(`${quantity}× ${product.name} added to cart`);
          }}
        >
          {soldOut ? "Sold out" : "Add to cart"}
        </Button>

        <Button
          size="lg"
          variant="outline"
          disabled={soldOut}
          onClick={() => {
            add(line, quantity);
            router.push("/checkout");
          }}
        >
          Buy now
        </Button>
      </div>

      <p className="mt-3 text-xs text-muted-foreground">
        {soldOut
          ? "This product is currently unavailable. Check back shortly."
          : `Subtotal for ${quantity} × ${product.name} is calculated at checkout.`}
      </p>
    </div>
  );
}
