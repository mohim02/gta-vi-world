import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";
import { locations } from "@/data/locations/locations";

export function generateStaticParams() {
  return locations.map((location) => ({
    slug: location.id,
  }));
}

export default function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-purple-400">
          Loading location...
        </div>
      }
    >
      <LocationDetailContent params={params} />
    </Suspense>
  );
}

async function LocationDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const location = locations.find((item) => item.id === slug);

  if (!location) {
    notFound();
  }

  const relatedLocations = locations
    .filter(
      (item) =>
        item.id !== location.id &&
        item.category === location.category
    )
    .slice(0, 3);

  return (
    <div className="min-h-screen">
      <MainHeader />

      <main className="map-page min-h-screen px-5 py-12 sm:px-8">
        <div className="mx-auto max-w-5xl">

          <nav className="mb-10 flex items-center gap-2 text-sm text-slate-400">
            <Link href="/" className="hover:text-purple-400">
              Home
            </Link>
            <span>/</span>
            <Link href="/map" className="hover:text-purple-400">
              World Map
            </Link>
            <span>/</span>
            <span className="text-purple-400">
              {location.name}
            </span>
          </nav>

          <section className="overflow-hidden rounded-3xl border border-purple-500/20 bg-[#101421] shadow-2xl shadow-purple-950/20">

            <div className="border-b border-white/10 p-6 sm:p-10">
              <span className="inline-block rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-purple-300">
                {location.category.replaceAll("-", " ")}
              </span>

              <h1 className="mt-6 text-3xl font-black tracking-tight text-white sm:text-5xl">
                {location.name}
              </h1>

              <p className="mt-5 max-w-3xl leading-8 text-slate-400">
                {location.description}
              </p>
            </div>

            <div className="grid gap-5 p-6 sm:grid-cols-2 sm:p-10">

              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <p className="text-xs font-bold tracking-widest text-purple-400">
                  MAP POSITION
                </p>
                <p className="mt-4 text-2xl font-bold text-white">
                  X: {location.position.x}%
                </p>
                <p className="mt-2 text-2xl font-bold text-white">
                  Y: {location.position.y}%
                </p>
                <p className="mt-3 text-xs text-slate-500">
                  Approximate position on the fan-made map concept.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <p className="text-xs font-bold tracking-widest text-purple-400">
                  LOCATION CATEGORY
                </p>
                <p className="mt-5 text-2xl font-bold capitalize text-white">
                  {location.category.replaceAll("-", " ")}
                </p>
                <p className="mt-3 text-sm text-slate-400">
                  Explore this location through the Leonida World Map.
                </p>
              </div>

            </div>

            <div className="border-t border-white/10 p-6 sm:p-10">
              <h2 className="text-lg font-bold text-white">
                Search Keywords
              </h2>

              <div className="mt-4 flex flex-wrap gap-2">
                {location.searchTerms.map((term) => (
                  <span
                    key={term}
                    className="rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-2 text-xs text-purple-300"
                  >
                    {term}
                  </span>
                ))}
              </div>
            </div>

          </section>

          {relatedLocations.length > 0 && (
            <section className="mt-12">
              <h2 className="text-2xl font-black text-white">
                Related Locations
              </h2>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {relatedLocations.map((item) => (
                  <Link
                    key={item.id}
                    href={`/map/${item.id}`}
                    className="rounded-2xl border border-white/10 bg-[#101421] p-5 transition hover:border-purple-500/50 hover:bg-purple-500/5"
                  >
                    <h3 className="font-bold text-white">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-xs capitalize text-slate-400">
                      {item.category.replaceAll("-", " ")}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <div className="mt-10">
            <Link
              href="/map"
              className="inline-flex rounded-xl border border-purple-500/30 bg-purple-500/10 px-6 py-3 text-sm font-bold text-purple-300 transition hover:bg-purple-500/20"
            >
              ← Back to World Map
            </Link>
          </div>

          <p className="mt-10 text-center text-xs text-slate-500">
            Independent fan-made project. Not affiliated with Rockstar Games.
            Some locations are fictional concepts.
          </p>

        </div>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}