import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-5xl px-4 py-8 text-center text-sm text-zinc-500">
        <nav aria-label="Footer" className="mb-3">
          <Link href="/faq" className="font-medium text-emerald-700 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600">
            FAQ
          </Link>
        </nav>
        <p>&copy; 2025 The Nebby Awards. Built for neighbors, by neighbors.</p>
      </div>
    </footer>
  );
}