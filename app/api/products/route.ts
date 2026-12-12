import { NextResponse } from "next/server";
import { getCatalogue, filterProducts } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") ?? "";
  const category = searchParams.get("category") ?? "all";

  const { products, categories, source } = await getCatalogue();
  const results = filterProducts(products, { query, category });

  return NextResponse.json({
    products: results,
    categories,
    source,
    count: results.length,
    total: products.length,
  });
}
