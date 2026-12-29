import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-24 px-4 text-center max-w-xl mx-auto">
      <p className="text-xs font-mono text-brand-orange uppercase tracking-widest mb-3">404</p>
      <h1 className="text-3xl font-black text-text-primary mb-3">Page Not Found</h1>
      <p className="text-sm text-text-secondary mb-8">
        The requested pump page or language route does not exist on 100pumps.com.
      </p>
      <Link
        href="/"
        className="inline-flex items-center px-6 py-3 rounded-lg bg-brand-orange hover:bg-brand-orange-hover text-white font-semibold text-sm transition-colors"
      >
        Return to 100Pumps Home
      </Link>
    </div>
  );
}
