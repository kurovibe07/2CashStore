"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/types";

export function AddToCartButton({
  product,
  quantity = 1,
  size = "default",
  className,
}: {
  product: Pick<Product, "slug" | "name" | "brand" | "price" | "accent" | "icon">;
  quantity?: number;
  size?: "default" | "sm" | "lg" | "icon";
  className?: string;
}) {
  const { add } = useCart();

  return (
    <Button
      size={size}
      className={className}
      onClick={() => {
        add(
          {
            slug: product.slug,
            name: product.name,
            brand: product.brand,
            price: product.price,
            accent: product.accent,
            icon: product.icon,
          },
          quantity,
        );
        toast.success(`${product.name} added to cart`);
      }}
    >
      <ShoppingCart className="h-4 w-4" />
      Add to cart
    </Button>
  );
}
