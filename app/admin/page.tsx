"use client";

import * as React from "react";
import { AlertCircle, KeyRound, Loader2, RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatDate, formatPrice } from "@/lib/utils";
import type { Order } from "@/lib/types";

type Stats = {
  orders: number;
  revenue: number;
  items: number;
  averageOrder: number;
};

type AdminPayload = { orders: Order[]; stats: Stats; storage: "supabase" | "memory" };

const STORAGE_KEY = "cashstore.admin.key";

export default function AdminPage() {
  const [key, setKey] = React.useState("");
  const [data, setData] = React.useState<AdminPayload | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [disabled, setDisabled] = React.useState(false);

  const load = React.useCallback(async (adminKey: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/admin/orders", {
        method: "POST",
        headers: { "content-type": "application/json", "x-admin-key": adminKey },
      });
      const payload: AdminPayload & { error?: string } = await response.json();

      if (response.status === 503) {
        setDisabled(true);
        setData(null);
        setError(payload.error ?? "Admin access is not configured.");
        return;
      }
      if (!response.ok) {
        setData(null);
        setError(payload.error ?? "Could not load orders.");
        return;
      }

      setDisabled(false);
      setData({ orders: payload.orders, stats: payload.stats, storage: payload.storage });
      try {
        window.sessionStorage.setItem(STORAGE_KEY, adminKey);
      } catch {
        // Session storage can be blocked; the current session still works.
      }
    } catch {
      setError("Network error while loading orders.");
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.sessionStorage.getItem(STORAGE_KEY);
    } catch {
      saved = null;
    }
    if (saved) {
      setKey(saved);
      void load(saved);
    }
  }, [load]);

  return (
    <div className="container-page py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Order admin</h1>
          <p className="mt-1 max-w-xl text-sm text-muted-foreground">
            Review orders captured by this storefront. Access requires the{" "}
            <code className="rounded bg-secondary px-1.5 py-0.5 text-xs">ADMIN_PASSWORD</code>{" "}
            environment variable.
          </p>
        </div>
        {data ? (
          <Button variant="outline" size="sm" onClick={() => load(key)} disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
            Refresh
          </Button>
        ) : null}
      </div>

      {!data ? (
        <form
          className="mt-6 max-w-md rounded-2xl border border-border bg-card p-5"
          onSubmit={(event) => {
            event.preventDefault();
            void load(key);
          }}
        >
          <label className="block text-sm">
            <span className="mb-1.5 flex items-center gap-1.5 font-medium">
              <KeyRound className="h-4 w-4 text-violet-600" /> Admin password
            </span>
            <Input
              type="password"
              value={key}
              onChange={(event) => setKey(event.target.value)}
              placeholder="Enter admin password"
              autoComplete="current-password"
              required
            />
          </label>
          <Button type="submit" className="mt-4 w-full" disabled={loading || key.length === 0}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            {loading ? "Checking…" : "Unlock orders"}
          </Button>
          {error ? (
            <p className="mt-3 flex items-start gap-2 rounded-xl bg-destructive/10 p-3 text-xs text-destructive">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              {error}
            </p>
          ) : null}
          {disabled ? (
            <p className="mt-3 rounded-xl bg-amber-50 p-3 text-xs text-amber-800">
              Add ADMIN_PASSWORD in your deployment environment variables, then reload this page.
            </p>
          ) : null}
        </form>
      ) : (
        <div className="mt-6 space-y-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Orders", value: data.stats.orders.toString() },
              { label: "Revenue", value: formatPrice(data.stats.revenue) },
              { label: "Items sold", value: data.stats.items.toString() },
              { label: "Avg. order", value: formatPrice(data.stats.averageOrder) },
            ].map((card) => (
              <div key={card.label} className="rounded-2xl border border-border bg-card p-4">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">{card.label}</p>
                <p className="mt-1 text-xl font-semibold">{card.value}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <Badge variant={data.storage === "supabase" ? "success" : "warning"}>
              {data.storage === "supabase" ? "Supabase storage" : "in-memory storage"}
            </Badge>
            {data.storage === "memory" ? (
              <span>
                Orders are kept in this server process. Configure Supabase to persist them across
                restarts.
              </span>
            ) : null}
          </div>

          {data.orders.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
              No orders yet. Place a test order from the storefront to see it here.
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-border">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-secondary/60 text-xs uppercase tracking-wide text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3">Order</th>
                    <th className="px-4 py-3">Customer</th>
                    <th className="px-4 py-3">Items</th>
                    <th className="px-4 py-3">Payment</th>
                    <th className="px-4 py-3 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {data.orders.map((order) => (
                    <tr key={order.id} className="bg-card">
                      <td className="px-4 py-3">
                        <p className="font-mono text-xs font-medium">{order.id}</p>
                        <p className="text-xs text-muted-foreground">{formatDate(order.createdAt)}</p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-medium">{order.customer.name}</p>
                        <p className="text-xs text-muted-foreground">{order.customer.email}</p>
                      </td>
                      <td className="px-4 py-3 text-xs text-muted-foreground">
                        {order.items.map((item) => `${item.quantity}× ${item.name}`).join(", ")}
                      </td>
                      <td className="px-4 py-3 capitalize">{order.paymentMethod}</td>
                      <td className="px-4 py-3 text-right font-medium">{formatPrice(order.total)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
