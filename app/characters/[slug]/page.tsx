
import Link from "next/link";
import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";
import { characters } from "@/data/characters/characters";

export const instant = false;

interface CharacterPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function CharacterDetailPage({
  params,
}: CharacterPageProps) {
  const { slug } = await params;

  const character = characters.find(
    (item) => item.slug === slug
  );

  if (!character) {
    return (
      <div className="min-h-screen">
        <MainHeader />
        <main className="min-h-screen px-5 py-24 text-center">
          <h1 className="text-4xl font-black text-white">
            CHARACTER NOT FOUND
          </h1>
          <Link
            href="/characters"
            className="mt-6 inline-block text-purple-400"
          >
            Back to Characters
          </Link>
        </main>
        <Footer />
        <BackToTop />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <MainHeader />

      <main className="character-detail-page min-h-screen px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-5xl">
          <nav className="mb-8 text-sm text-slate-400">
            <Link href="/">Home</Link>
            {" / "}
            <Link href="/characters">Characters</Link>
            {" / "}
            <span className="text-purple-400">
              {character.name}
            </span>
          </nav>

          <section className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
            {character.image && (
              <div className="h-72 overflow-hidden sm:h-96">
                <img
                  src={character.image}
                  alt={character.name}
                 className="h-full w-full object-contain"
              />
                 </div>
            )}

            <div className="p-8 sm:p-12">
              <span className="text-sm font-semibold uppercase tracking-widest text-purple-400">
                {character.category}
              </span>

              <h1 className="mt-5 break-words text-4xl font-black text-white sm:text-6xl">
                {character.name}
              </h1>

              <p className="mt-4 text-lg font-semibold text-slate-300">
                {character.role}
              </p>

              <p className="mt-6 max-w-3xl leading-8 text-slate-400">
                {character.introduction}
              </p>
            </div>
          </section>

          <section className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-8 sm:p-10">
            <span className="text-sm font-semibold uppercase tracking-widest text-purple-400">
              BIOGRAPHY
            </span>

            <h2 className="mt-4 text-2xl font-bold text-white">
              About {character.name}
            </h2>

            <p className="mt-5 leading-8 text-slate-400">
              {character.biography}
            </p>
          </section>

          {character.connections.length > 0 && (
            <section className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-8 sm:p-10">
              <span className="text-sm font-semibold uppercase tracking-widest text-purple-400">
                STORY CONNECTIONS
              </span>

              <h2 className="mt-4 text-2xl font-bold text-white">
                Related Characters
              </h2>

              <div className="mt-6 flex flex-wrap gap-3">
                {character.connections.map((connection) => (
                  <Link
                    key={connection.name}
                    href={connection.href}
                    className="rounded-xl border border-white/10 px-5 py-3 text-slate-300 transition hover:border-purple-500 hover:text-purple-400"
                  >
                    {connection.name} →
                  </Link>
                ))}
              </div>
            </section>
          )}

          <div className="mt-10">
            <Link
              href="/characters"
              className="font-semibold text-purple-400 hover:text-purple-300"
            >
              ← Back to Character Database
            </Link>
          </div>
        </div>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
