import { cacheLife } from "next/cache";
import { BRAND, CITY, HOURS } from "@/lib/site";

// Server Component: the year is computed on the server and cached, so it is
// part of the static shell (a raw `new Date()` would fail prerendering under
// cacheComponents).
export async function SiteFooter() {
  "use cache";
  cacheLife("days");
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 py-12 text-gray-400">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 text-center md:flex-row md:text-left">
        <div>
          <p className="text-xl font-bold text-white">
            <span aria-hidden="true">🥗</span> {BRAND}
          </p>
          <p className="mt-1 text-sm">Fresh fruit bowls every weekend in {CITY}</p>
        </div>
        <div className="text-sm">
          <p>Saturday and Sunday</p>
          <p>{HOURS}</p>
        </div>
        <p className="text-sm">
          © {year} {BRAND}
        </p>
      </div>
    </footer>
  );
}
