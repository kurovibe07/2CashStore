import { NextResponse } from "next/server";
import { z } from "zod";
import { getCatalogue } from "@/lib/catalog";
import { notifyOrder } from "@/lib/discord";
import { buildOrderItems, createOrderRecord, saveOrder } from "@/lib/orders";
import { getSupabase } from "@/lib/supabase";
import type { Order } from "@/lib/types";

export const dynamic = "force-dynamic";

const checkoutSchema = z.object({
  items: z
    .array(
      z.object({
        slug: z.string().min(1).max(120),
        quantity: z.number().int().min(1).max(99),
      }),
    )
    .min(1)
    .max(25),
  customer: z.object({
    name: z.string().trim().min(2).max(80),
    email: z.string().trim().email().max(160),
    note: z.string().trim().max(500).optional(),
  }),
  paymentMethod: z.enum(["card", "crypto", "balance"]),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Check the checkout details and try again.", issues: parsed.error.issues },
      { status: 400 },
    );
  }

  const { products } = await getCatalogue();
  const catalogue = new Map(
    products.map((product) => [
      product.slug,
      { name: product.name, brand: product.brand, price: product.price, stock: product.stock },
    ]),
  );

  const unknown = parsed.data.items.filter((line) => !catalogue.has(line.slug));
  if (unknown.length > 0) {
    return NextResponse.json(
      { error: `Unknown product: ${unknown.map((line) => line.slug).join(", ")}` },
      { status: 400 },
    );
  }

  const outOfStock = parsed.data.items.filter((line) => {
    const product = catalogue.get(line.slug);
    return !product || product.stock <= 0;
  });
  if (outOfStock.length > 0) {
    return NextResponse.json(
      { error: "One or more products are sold out. Update your cart and retry." },
      { status: 409 },
    );
  }

  // Merge duplicate lines so a repeated slug cannot be double counted.
  const merged = new Map<string, number>();
  for (const line of parsed.data.items) {
    merged.set(line.slug, Math.min(99, (merged.get(line.slug) ?? 0) + line.quantity));
  }

  const items = buildOrderItems(
    Array.from(merged, ([slug, quantity]) => ({ slug, quantity })),
    new Map(
      Array.from(catalogue, ([slug, product]) => [
        slug,
        { name: product.name, brand: product.brand, price: product.price },
      ]),
    ),
  );

  if (items.length === 0) {
    return NextResponse.json({ error: "No valid items in the cart." }, { status: 400 });
  }

  let order: Order = createOrderRecord({
    items,
    customer: parsed.data.customer,
    paymentMethod: parsed.data.paymentMethod,
    source: "memory",
  });

  const supabase = getSupabase();
  if (supabase) {
    try {
      const { error } = await supabase.from("orders").insert({
        id: order.id,
        created_at: order.createdAt,
        status: order.status,
        customer_name: order.customer.name,
        customer_email: order.customer.email,
        note: order.customer.note ?? null,
        payment_method: order.paymentMethod,
        items: order.items,
        item_count: order.itemCount,
        subtotal: order.subtotal,
        discount: order.discount,
        total: order.total,
      });
      if (!error) order = { ...order, source: "supabase" };
    } catch {
      // The order is still returned and kept locally.
    }
  }

  await saveOrder(order);
  await notifyOrder(order);

  return NextResponse.json({ order }, { status: 201 });
}
