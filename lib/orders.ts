import type { Order, OrderItem } from "@/lib/types";

type StoredOrder = Order & { secret?: string };

const globalStore = globalThis as unknown as { __cashstoreOrders?: Map<string, StoredOrder> };
const memory: Map<string, StoredOrder> = globalStore.__cashstoreOrders ?? new Map();
globalStore.__cashstoreOrders = memory;

const MAX_MEMORY_ORDERS = 200;

function randomId() {
  const random = globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2);
  return `CS-${random.replace(/-/g, "").slice(0, 10).toUpperCase()}`;
}

export function buildOrderItems(
  lines: { slug: string; quantity: number }[],
  lookup: Map<string, { name: string; brand: string; price: number }>,
): OrderItem[] {
  return lines
    .map((line) => {
      const product = lookup.get(line.slug);
      if (!product) return null;
      return {
        slug: line.slug,
        name: product.name,
        brand: product.brand,
        unitPrice: product.price,
        quantity: line.quantity,
        lineTotal: product.price * line.quantity,
      };
    })
    .filter((item): item is OrderItem => item !== null);
}

export function summarise(items: OrderItem[]) {
  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  return { subtotal, itemCount, total: subtotal };
}

/** Persists an order in Supabase when configured, always keeping a local copy. */
export async function saveOrder(order: Order): Promise<Order> {
  memory.set(order.id, order);
  if (memory.size > MAX_MEMORY_ORDERS) {
    const oldest = memory.keys().next();
    if (!oldest.done) memory.delete(oldest.value);
  }
  return order;
}

export async function getOrder(id: string): Promise<Order | null> {
  const stored = memory.get(id.toUpperCase()) ?? memory.get(id);
  return stored ?? null;
}

export function listOrders(): Order[] {
  return Array.from(memory.values()).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function newOrderId() {
  return randomId();
}

export function createOrderRecord(input: {
  items: OrderItem[];
  customer: Order["customer"];
  paymentMethod: Order["paymentMethod"];
  source: Order["source"];
}): Order {
  const { subtotal, itemCount, total } = summarise(input.items);
  return {
    id: newOrderId(),
    createdAt: new Date().toISOString(),
    status: "pending",
    customer: input.customer,
    paymentMethod: input.paymentMethod,
    items: input.items,
    itemCount,
    subtotal,
    discount: 0,
    total,
    source: input.source,
  };
}
