import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-page py-24">
      <div className="mx-auto max-w-md text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-violet-600">404</p>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight">That page is out of stock</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you were looking for does not exist. Head back to the catalogue to find what you
          need.
        </p>
        <Link href="/#catalogue" className={`${buttonVariants()} mt-6`}>
          Back to catalogue
        </Link>
      </div>
    </div>
  );
}
