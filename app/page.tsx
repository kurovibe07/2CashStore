import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Clock,
  Headphones,
  Lock,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { Catalogue } from "@/components/catalogue";
import { ProductVisual } from "@/components/product-visual";
import { buttonVariants } from "@/components/ui/button";
import { getCatalogue } from "@/lib/catalog";
import { cn, formatPrice } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { products, categories, source } = await getCatalogue();
  const featured = [...products]
    .sort((a, b) => Number(b.featured) - Number(a.featured) || b.reviewCount - a.reviewCount)
    .slice(0, 3);
  const cheapest = products.reduce(
    (min, product) => (product.price < min.price ? product : min),
    products[0],
  );

  return (
    <div className="pb-10">
      <section className="relative overflow-hidden border-b border-border bg-slate-950 text-white">
        <div className="absolute inset-0 hero-glow opacity-90" aria-hidden />
        <div className="container-page relative py-16 sm:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" />
                {products.length} digital products · instant delivery
              </span>

              <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                Digital goods,
                <br />
                <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-sky-300 bg-clip-text text-transparent">
                  delivered in seconds.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base text-white/70 sm:text-lg">
                Gift cards, game credits and subscriptions at below-store prices. Search the
                catalogue, check out, and redeem your code right away — no waiting for an email.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="#catalogue"
                  className={cn(buttonVariants({ size: "lg" }), "shadow-lg shadow-violet-900/40")}
                >
                  Browse catalogue
                  <ArrowRight className="h-4 w-4" />
                </Link>
                {cheapest ? (
                  <Link
                    href={`/product/${cheapest.slug}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-medium text-white/90 transition hover:bg-white/10"
                  >
                    Deals from {formatPrice(cheapest.price)}
                  </Link>
                ) : null}
              </div>

              <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6 text-sm">
                <div>
                  <dt className="text-white/50">Orders delivered</dt>
                  <dd className="mt-1 text-xl font-semibold">182k+</dd>
                </div>
                <div>
                  <dt className="text-white/50">Average rating</dt>
                  <dd className="mt-1 text-xl font-semibold">4.8/5</dd>
                </div>
                <div>
                  <dt className="text-white/50">Delivery time</dt>
                  <dd className="mt-1 text-xl font-semibold">&lt; 10s</dd>
                </div>
              </dl>
            </div>

            <div className="relative hidden lg:block">
              <div className="absolute -inset-6 rounded-[2rem] bg-white/5 blur-2xl" aria-hidden />
              <div className="relative rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur">
                <div className="flex items-center justify-between text-xs text-white/60">
                  <span>Trending right now</span>
                  <span className="inline-flex items-center gap-1 text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> in stock
                  </span>
                </div>
                <ul className="mt-4 space-y-3">
                  {featured.map((product) => (
                    <li key={product.slug}>
                      <Link
                        href={`/product/${product.slug}`}
                        className="flex items-center gap-3 rounded-2xl bg-white/5 p-3 transition hover:bg-white/10"
                      >
                        <ProductVisual
                          icon={product.icon}
                          accent={product.accent}
                          brand={product.brand}
                          size="sm"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium">{product.name}</span>
                          <span className="block text-xs text-white/50">
                            {product.delivery === "instant" ? "Instant code" : "Email delivery"} ·{" "}
                            {product.reviewCount.toLocaleString()} reviews
                          </span>
                        </span>
                        <span className="text-sm font-semibold">{formatPrice(product.price)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex items-center gap-2 rounded-xl bg-white/5 p-3 text-xs text-white/60">
                  <Lock className="h-4 w-4 text-emerald-300" />
                  Checkout is encrypted; codes are single-use and verified.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="border-b border-border bg-secondary/40">
        <div className="container-page grid gap-4 py-5 text-sm sm:grid-cols-3">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Zap className="h-4 w-4 text-violet-600" /> Automated code delivery
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-violet-600" /> Verified suppliers only
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Headphones className="h-4 w-4 text-violet-600" /> 24/7 human support
          </div>
        </div>
      </div>

      <div className="container-page mt-12">
        <Catalogue products={products} categories={categories} source={source} />
      </div>

      <section id="how-it-works" className="container-page mt-20 scroll-mt-20">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">How it works</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            {
              icon: BadgeCheck,
              title: "1. Pick your product",
              body: "Search the catalogue by brand or category and check live stock and price.",
            },
            {
              icon: Lock,
              title: "2. Check out securely",
              body: "Choose card, crypto or store balance. Totals are recalculated server-side.",
            },
            {
              icon: Clock,
              title: "3. Redeem instantly",
              body: "Your order confirmation holds the redemption reference and delivery status.",
            },
          ].map((step) => (
            <div key={step.title} className="rounded-2xl border border-border bg-card p-6">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <step.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-semibold">{step.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page mt-16">
        <div className="overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-violet-600 to-indigo-700 px-6 py-10 text-white sm:px-10">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">
                Ready when you are — no account needed.
              </h2>
              <p className="mt-2 max-w-xl text-sm text-white/75">
                Add products to the cart and check out as a guest. Your order reference is shown
                immediately and stored for support follow-up.
              </p>
            </div>
            <Link
              href="#catalogue"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-violet-700 transition hover:bg-white/90"
            >
              Start shopping
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
