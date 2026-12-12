import type { Metadata } from "next";
import { Toaster } from "sonner";
import { CartProvider } from "@/lib/cart";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "CashStore — instant digital goods",
  description:
    "Gift cards, game credits and subscriptions delivered instantly. Search the catalogue, pay in seconds and redeem straight away.",
  openGraph: {
    title: "CashStore — instant digital goods",
    description:
      "Gift cards, game credits and subscriptions delivered instantly.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </div>
          <Toaster position="top-center" richColors closeButton />
        </CartProvider>
      </body>
    </html>
  );
}
