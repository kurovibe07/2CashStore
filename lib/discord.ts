import type { Order } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

/**
 * Posts a new order to the configured Discord webhook.
 * Returns true when the notification was accepted by Discord.
 */
export async function notifyOrder(order: Order): Promise<boolean> {
  const webhook = process.env.DISCORD_WEBHOOK_URL;
  if (!webhook) return false;

  const lines = order.items
    .map((item) => `• ${item.quantity}× ${item.name} — ${formatPrice(item.lineTotal)}`)
    .join("\n");

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        username: "CashStore",
        embeds: [
          {
            title: `New order ${order.id}`,
            color: 0x7c3aed,
            description: lines,
            fields: [
              { name: "Total", value: formatPrice(order.total), inline: true },
              { name: "Payment", value: order.paymentMethod, inline: true },
              { name: "Customer", value: order.customer.email, inline: false },
            ],
            timestamp: order.createdAt,
          },
        ],
      }),
    });
    return response.ok;
  } catch {
    return false;
  }
}
