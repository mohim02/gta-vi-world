import Link from "next/link";
import { Newspaper, Megaphone, RefreshCw, Wrench, Film, Globe, MessageCircle, Search, ArrowRight, Heart } from "lucide-react";
import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";

const newsSections = [
  {
    title: "Official Announcements",
    description: "Official statements and announcements from Rockstar Games.",
    href: "/news/announcements",
    icon: Megaphone,
  },
  {
    title: "Game Updates",
    description: "News about new features and changes in GTA VI.",
    href: "/news/updates",
    icon: RefreshCw,
  },
  {
    title: "Patch Information",
    description: "Organized information about game patches and fixes.",
    href: "/news/patches",
    icon: Wrench,
  },
  {
    title: "Trailer Announcements",
    description: "Trailer releases and official video announcements.",
    href: "/news/trailers",
    icon: Film,
  },
  {
    title: "Gaming Industry News",
    description: "Relevant developments from the wider gaming industry.",
    href: "/news/industry",
    icon: Globe,
  },
  {
    title: "Rumours & Speculation",
    description: "Community rumours clearly separated from verified news.",
    href: "/news/rumours",
    icon: MessageCircle,
  },
];

export default function NewsPage() {
  return (
    <>
      <MainHeader />

      <main className="min-h-screen">
        <section className="relative overflow-hidden px-6 py-24 text-center">
          <div className="absolute inset-0 bg-gradient-to-b from-purple-600/15 via-blue-500/5 to-transparent" />

          <div className="relative mx-auto max-w-4xl">
           <div className="news-center-badge mb-6 inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
              <Newspaper size={16} />
              GTA VI NEWS CENTER
            </div>

            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              News & <span className="text-purple-400">Updates</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
              Follow GTA VI announcements, game updates, trailers and
              gaming industry developments — all organized in one place.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
             <Link
  href="/favourites"
  className="news-favourites-button inline-flex items-center gap-2 rounded-xl border border-pink-600 bg-pink-600 px-6 py-3 font-semibold text-white transition hover:bg-pink-500"
>
  <Heart size={18} />
  Favourite Articles
</Link>
              <Link
                href="/news/search"
                className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-500"
              >
                <Search size={18} />
                Search News
              </Link>

              <Link
                href="/news/announcements"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3 font-semibold transition hover:bg-white/10"
              >
                Official Announcements
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16">
          <div className="mb-10">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-purple-400">
              Explore News
            </p>
            <h2 className="text-3xl font-bold">News Categories</h2>
            <p className="mt-3 max-w-2xl text-gray-400">
              Explore different types of GTA VI news and gaming updates.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {newsSections.map((section) => {
              const Icon = section.icon;

              return (
                <Link
                  key={section.title}
                  href={section.href}
                  className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-purple-400/40 hover:bg-purple-500/[0.06]"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/15 text-purple-400">
                    <Icon size={23} />
                  </div>

                  <h3 className="text-xl font-semibold transition group-hover:text-purple-400">
                    {section.title}
                  </h3>

                  <p className="mt-3 min-h-12 text-sm leading-6 text-gray-400">
                    {section.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2 text-sm font-medium text-purple-400">
                    Explore Section
                    <ArrowRight
                      size={16}
                      className="transition group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-20">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center sm:p-12">
            <h2 className="text-2xl font-bold">Stay Informed</h2>
            <p className="mx-auto mt-3 max-w-2xl text-gray-400">
              Our news database will organize verified announcements,
              update history and community discussions in one place.
            </p>
            <p className="mt-5 text-sm text-gray-500">
              Rumours and speculation will always be labelled separately
              from confirmed information.
            </p>
          </div>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}