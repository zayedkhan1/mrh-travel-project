import Link from "next/link";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-24 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-surface text-royal ring-1 ring-royal/15">
        <Compass className="h-8 w-8" />
      </div>
      <p className="text-xs font-bold uppercase tracking-widest text-gold">
        404 — Page Not Found
      </p>
      <h1 className="mt-2 text-3xl font-bold text-navy">
        This Route Could Not Be Found
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">
        The page you requested may have been moved or is unavailable. Explore
        our travel consultancy services or head back to the homepage.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Button asChild variant="default">
          <Link href="/">Back to Homepage</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/services">View Services</Link>
        </Button>
      </div>
    </div>
  );
}
