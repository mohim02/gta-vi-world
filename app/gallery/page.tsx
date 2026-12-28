import Link from "next/link";
import {
  Image,
  Camera,
  Monitor,
  Film,
  Images,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";
import GalleryPreview from "@/components/gallery/GalleryPreview";
const gallerySections = [
  {
    title: "Official Screenshots",
    description: "Explore officially released GTA VI screenshots.",
    href: "/gallery/screenshots",
    icon: Camera,
    label: "OFFICIAL MEDIA",
  },
  {
    title: "Wallpapers",
    description: "Discover GTA VI themed desktop and mobile wallpapers.",
    href: "/gallery/wallpapers",
    icon: Monitor,
    label: "WALLPAPERS",
  },
  {
    title: "Official Trailers",
    description: "Find official trailers and promotional videos.",
    href: "/gallery/trailers",
    icon: Film,
    label: "VIDEO",
  },
  {
    title: "Video Collection",
    description: "Browse a collection of GTA VI related videos.",
    href: "/gallery/videos",
    icon: Images,
    label: "COLLECTION",
  },
];

export default function GalleryPage() {
  return (
    <>
      <MainHeader />

      <main className="min-h-screen px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <section className="relative overflow-hidden rounded-3xl border border-purple-400/20 bg-gradient-to-br from-purple-950/50 via-[#101421] to-blue-950/40 px-6 py-20 text-center sm:px-12">
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-purple-500/10 blur-3xl" />
            <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

            <div className="relative">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
                <Image size={16} />
                GTA VI MEDIA CENTER
              </div>

              <h1 className="text-4xl font-bold sm:text-6xl">
                Gallery <span className="text-purple-400">& Media</span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
                Explore GTA VI screenshots, wallpapers, trailers and visual
                collections in one organized media hub.
              </p>

              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <Link
                  href="/gallery/screenshots"
                  className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-500"
                >
                  Explore Gallery
                  <ArrowRight size={17} />
                </Link>

                <Link
                  href="/gallery/wallpapers"
                  className="rounded-xl border border-white/15 px-6 py-3 font-semibold text-white transition hover:border-purple-400/50 hover:bg-white/5"
                >
                  Browse Wallpapers
                </Link>
              </div>
            </div>
          </section>

          <section className="mt-16">
            <div className="mb-8">
              <p className="text-sm font-semibold tracking-widest text-purple-400">
                EXPLORE MEDIA
              </p>

              <h2 className="mt-2 text-3xl font-bold">
                Media Collections
              </h2>

              <p className="mt-3 text-gray-400">
                Browse different types of GTA VI visual content.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {gallerySections.map((section) => {
                const Icon = section.icon;

                return (
                  <Link
                    key={section.title}
                    href={section.href}
                    className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-purple-400/40 hover:bg-purple-500/[0.05]"
                  >
                    <div className="mb-7 flex items-center justify-between">
                      <div className="rounded-xl border border-purple-400/20 bg-purple-500/10 p-3 text-purple-400 transition group-hover:bg-purple-500/20">
                        <Icon size={25} />
                      </div>

                      <ArrowRight
                        size={19}
                        className="text-gray-500 transition group-hover:translate-x-1 group-hover:text-purple-400"
                      />
                    </div>

                    <p className="text-xs font-semibold tracking-wider text-purple-400">
                      {section.label}
                    </p>

                    <h3 className="mt-3 text-xl font-semibold">
                      {section.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-gray-400">
                      {section.description}
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>

          <section className="mt-16 rounded-2xl border border-white/10 bg-white/[0.03] p-7 sm:p-9">
                      <GalleryPreview />
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-emerald-500/10 p-3 text-emerald-400">
                <ShieldCheck size={24} />
              </div>

              <div>
                <h2 className="text-xl font-semibold">
                  Media Sources & Attribution
                </h2>

                <p className="mt-3 max-w-3xl text-sm leading-7 text-gray-400">
                  Official media will be identified separately from fan-made
                  content. Original creators and source links will be credited
                  wherever applicable. GTA VI WORLD is an independent fan
                  project and is not affiliated with Rockstar Games.
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}