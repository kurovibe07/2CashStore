import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Check, Clock, ShieldCheck, Star, Tag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ProductPurchase } from "@/components/product-purchase";
import { ProductVisual } from "@/components/product-visual";
import { ProductCard } from "@/components/product-card";
import { getCatalogue, getProductBySlug } from "@/lib/catalog";
import { discountPercent, formatPrice } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product not found — CashStore" };
  return {
    title: `${product.name} — CashStore`,
    description: product.summary,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const { products } = await getCatalogue();
  const related = products
    .filter((item) => item.category === product.category && item.slug !== product.slug)
    .slice(0, 4);

  const discount = discountPercent(product.price, product.compareAtPrice);

  return (
    <div className="container-page py-8">
      <Link
        href="/#catalogue"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to catalogue
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <div className="flex items-center justify-center rounded-3xl border border-border bg-secondary/50 p-12">
            <ProductVisual
              icon={product.icon}
              accent={product.accent}
              brand={product.brand}
              size="lg"
            />
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3 text-xs text-muted-foreground">
            <div className="flex flex-col items-center gap-1 rounded-xl border border-border p-3 text-center">
              <Clock className="h-4 w-4 text-violet-600" />
              {product.delivery === "instant" ? "Instant code" : "Email delivery"}
            </div>
            <div className="flex flex-col items-center gap-1 rounded-xl border border-border p-3 text-center">
              <ShieldCheck className="h-4 w-4 text-violet-600" />
              Verified supplier
            </div>
            <div className="flex flex-col items-center gap-1 rounded-xl border border-border p-3 text-center">
              <Tag className="h-4 w-4 text-violet-600" />
              Below store price
            </div>
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">{product.category}</Badge>
            {product.featured ? <Badge variant="success">Best seller</Badge> : null}
            {product.stock > 0 ? (
              <Badge variant="outline">{product.stock} in stock</Badge>
            ) : (
              <Badge variant="warning">Sold out</Badge>
            )}
          </div>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{product.name}</h1>
          <p className="mt-1 text-sm text-muted-foreground">by {product.brand}</p>

          <div className="mt-3 flex items-center gap-2 text-sm">
            <span className="flex items-center gap-1 font-medium">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              {product.rating.toFixed(1)}
            </span>
            <span className="text-muted-foreground">
              ({product.reviewCount.toLocaleString()} verified reviews)
            </span>
          </div>

          <div className="mt-6 flex flex-wrap items-end gap-3">
            <span className="text-3xl font-semibold tracking-tight">{formatPrice(product.price)}</span>
            {product.compareAtPrice && product.compareAtPrice > product.price ? (
              <>
                <span className="text-base text-muted-foreground line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
                <Badge variant="success">Save {discount}%</Badge>
              </>
            ) : null}
          </div>

          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{product.description}</p>

          <ProductPurchase product={product} />

          <ul className="mt-6 grid gap-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-emerald-600" /> No account required — guest checkout
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-emerald-600" /> Replacement guarantee on invalid codes
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-emerald-600" /> Order reference stored for support
            </li>
          </ul>

          {product.tags.length > 0 ? (
            <div className="mt-6 flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-secondary px-2.5 py-1 text-xs text-muted-foreground"
                >
                  #{tag}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      {related.length > 0 ? (
        <section className="mt-16">
          <h2 className="text-xl font-semibold tracking-tight">More in {product.category}</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
