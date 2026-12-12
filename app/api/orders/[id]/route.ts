import { NextResponse } from "next/server";
import { getOrder } from "@/lib/orders";

export const dynamic = "force-dynamic";

function maskEmail(email: string) {
  const [local, domain] = email.split("@");
  if (!domain) return "***";
  const visible = local.slice(0, 1);
  return `${visible}${"*".repeat(Math.max(2, local.length - 1))}@${domain}`;
}

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const order = await getOrder(id);
  if (!order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  return NextResponse.json({
    order: {
      id: order.id,
      createdAt: order.createdAt,
      status: order.status,
      items: order.items,
      itemCount: order.itemCount,
      subtotal: order.subtotal,
      total: order.total,
      paymentMethod: order.paymentMethod,
      customer: { name: order.customer.name, email: maskEmail(order.customer.email) },
    },
  });
}
