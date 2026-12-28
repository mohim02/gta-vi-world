
import Link from "next/link";
import WorldMap from "@/components/map/WorldMap";
import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";
import { Compass, MapPin, Trees, Umbrella } from "lucide-react";
export default function WorldMapPage() {
  return (
    <div className="min-h-screen">
      <MainHeader />

      <main className="map-page min-h-screen px-5 py-12 sm:px-8">
        <div className="mx-auto max-w-7xl">

          <nav className="mb-8 flex items-center gap-2 text-sm text-slate-400">
            <Link href="/" className="hover:text-purple-400">
              Home
            </Link>
            <span>/</span>
            <span className="text-purple-400">World Map</span>
          </nav>

          <section className="mb-10 text-center">
            <span className="text-xs font-bold tracking-[0.3em] text-purple-400">
              EXPLORE THE WORLD
            </span>

            <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-6xl">
              INTERACTIVE WORLD MAP
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-slate-400">
              Discover the cities, landmarks, beaches and hidden
              places across the world of GTA VI.
            </p>
          </section>

          <section className="overflow-hidden rounded-3xl border border-purple-500/20 bg-[#101421] shadow-2xl shadow-purple-950/20">

            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 p-5">
              <div>
                <h2 className="text-lg font-bold text-white">
                  LEONIDA EXPLORER
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  World exploration interface
                </p>
              </div>

              <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-xs font-semibold text-purple-300">
                MAP PREVIEW
              </span>
            </div>

            <div className="p-3 sm:p-5">
  <WorldMap />
</div>

            <div className="grid grid-cols-2 gap-px border-t border-white/10 bg-white/10 sm:grid-cols-4">
              {[
                "CITY DISCOVERY",
                "LOCATION SEARCH",
                "MAP MARKERS",
                "EXPLORE GUIDES",
              ].map((item) => (
                <div
                  key={item}
                  className="bg-[#101421] px-3 py-5 text-center text-[10px] font-bold tracking-wider text-slate-400 sm:text-xs"
                >
                  {item}
                </div>
              ))}
            </div>
          </section>

         <section className="mt-16">
  <div className="mb-8 text-center">
    <span className="text-xs font-bold tracking-[0.3em] text-purple-400">
      DISCOVER LEONIDA
    </span>
    <h2 className="mt-3 text-3xl font-black text-white">
      LOCATION DISCOVERY GUIDES
    </h2>
    <p className="mt-3 text-sm text-slate-400">
      Explore different environments and discover interesting places.
    </p>
  </div>

  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
    {[
      {
        title: "City Discovery",
        description: "Explore cities and discover urban locations.",
        icon: Compass,
      },
      {
        title: "Landmark Explorer",
        description: "Discover notable landmarks across Leonida.",
        icon: MapPin,
      },
      {
        title: "Countryside Escape",
        description: "Explore forests, lakes and natural areas.",
        icon: Trees,
      },
      {
        title: "Beach Exploration",
        description: "Discover beaches and coastal locations.",
        icon: Umbrella,
      },
    ].map((guide) => {
      const Icon = guide.icon;

      return (
        <Link
          key={guide.title}
          href="/map"
          className="group rounded-2xl border border-purple-500/20 bg-[#101421] p-6 transition hover:-translate-y-1 hover:border-purple-500/50 hover:bg-purple-500/5"
        >
          <Icon
            size={30}
            className="text-purple-400 transition group-hover:scale-110"
          />
          <h3 className="mt-5 text-lg font-bold text-white">
            {guide.title}
          </h3>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            {guide.description}
          </p>
          <span className="mt-5 inline-block text-xs font-bold text-purple-400">
            EXPLORE MAP →
          </span>
        </Link>
      );
    })}
  </div>
</section>
         
          <p className="mt-6 text-center text-xs text-slate-500">
            Independent fan-made project. Not affiliated with Rockstar Games.
          </p>
        </div>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}

