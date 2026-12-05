import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { TopoBackground } from "@/components/topo-background";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center justify-center overflow-hidden px-5 pt-24">
      <TopoBackground className="absolute inset-0 h-full w-full" />
      <div className="relative text-center">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
          Error 404 · feature not found
        </p>
        <h1 className="mt-6 text-7xl font-semibold tracking-[-0.05em] sm:text-9xl">
          Off the <em className="font-serif font-normal italic text-accent">map</em>.
        </h1>
        <p className="mx-auto mt-6 max-w-md text-muted">
          The page you&rsquo;re looking for doesn&rsquo;t exist or has moved to new coordinates.
        </p>
        <Link
          href="/"
          className="group mt-10 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-colors hover:bg-accent hover:text-accent-fg"
        >
          <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-0.5" />
          Back to home
        </Link>
      </div>
    </section>
  );
}
