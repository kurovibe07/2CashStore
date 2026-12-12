import { NextResponse } from "next/server";
import { createHash, timingSafeEqual } from "node:crypto";
import { listOrders } from "@/lib/orders";
import { isSupabaseConfigured } from "@/lib/supabase";

export const dynamic = "force-dynamic";

function digest(value: string) {
  return createHash("sha256").update(value).digest();
}

export async function POST(request: Request) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) {
    return NextResponse.json(
      {
        error:
          "Admin access is disabled. Set the ADMIN_PASSWORD environment variable on the deployment to enable order management.",
      },
      { status: 503 },
    );
  }

  const provided = request.headers.get("x-admin-key") ?? "";
  const match =
    provided.length > 0 && timingSafeEqual(digest(provided), digest(expected));

  if (!match) {
    return NextResponse.json({ error: "Incorrect admin password." }, { status: 401 });
  }

  const orders = listOrders();
  const revenue = orders.reduce((sum, order) => sum + order.total, 0);
  const items = orders.reduce((sum, order) => sum + order.itemCount, 0);

  return NextResponse.json({
    orders,
    storage: isSupabaseConfigured() ? "supabase" : "memory",
    stats: {
      orders: orders.length,
      revenue,
      items,
      averageOrder: orders.length > 0 ? Math.round(revenue / orders.length) : 0,
    },
  });
}
