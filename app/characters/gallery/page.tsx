import Link from "next/link";
import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";

const galleryItems = [
  {
    number: "01",
    name: "Jason Duval",
    category: "MAIN CHARACTER",
    description: "Explore the character profile and story of Jason Duval.",
    href: "/characters/jason",
  },
  {
    number: "02",
    name: "Lucia Caminos",
    category: "MAIN CHARACTER",
    description: "Discover Lucia Caminos and her role in GTA VI.",
    href: "/characters/lucia",
  },
  {
    number: "03",
    name: "Supporting Cast",
    category: "CHARACTER COLLECTION",
    description: "Meet the supporting characters of Leonida.",
    href: "/characters/supporting",
  },
];

export default function CharacterGalleryPage() {
  return (
    <>
      <MainHeader />

      <main className="character-gallery-page">
        <div className="character-gallery-container">
          <section className="character-gallery-hero">
            <span className="section-eyebrow">VISUAL COLLECTION</span>
            <h1>Character Gallery</h1>
            <p>
              Explore the characters of Grand Theft Auto VI through a
              dedicated collection of character profiles and visual
              references.
            </p>
            <Link href="/characters">← Back to Characters</Link>
          </section>

          <section className="character-gallery-section">
            <div className="character-gallery-heading">
              <span className="section-eyebrow">EXPLORE THE CAST</span>
              <h2>Character Collections</h2>
              <p>
                Browse the available character collections and discover more
                about the people of Leonida.
              </p>
            </div>

            <div className="character-gallery-grid">
              {galleryItems.map((item) => (
                <article className="character-gallery-card" key={item.number}>
                  <div className="character-gallery-art">
                    <img
                      src={
                        item.number === "01"
                          ? "/images/jason-duval.png"
                          : item.number === "02"
                            ? "/images/lucia-caminos.png"
                            : "/images/featured-characters.png"
                      }
                      alt={item.name}
                    />
                  </div>

                  <div className="character-gallery-content">
                    <span className="gallery-category">{item.category}</span>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <Link href={item.href}>Explore Collection →</Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="character-gallery-note">
            <span className="section-eyebrow">GALLERY UPDATES</span>
            <h2>More Visual Content Coming Soon</h2>
            <p>
              Additional character artwork and gallery entries will be added
              as verified visual material becomes available.
            </p>
          </section>
        </div>
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}