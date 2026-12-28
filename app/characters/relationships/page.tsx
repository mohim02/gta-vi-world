import Link from "next/link";
import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";

export default function CharacterRelationshipsPage() {
  return (
    <>
      <MainHeader />

      <main className="relationships-page">
        <div className="relationships-container">
          <div className="relationships-hero">
            <span className="section-eyebrow">CHARACTER DATABASE</span>
            <h1>Character Relationships</h1>
            <p>
              Explore the known connections, partnerships, and relationships
              between the characters of Grand Theft Auto VI.
            </p>
            <Link href="/characters">← Back to Characters</Link>
          </div>

          <section className="relationships-section">
            <div className="relationships-heading">
              <span className="section-eyebrow">MAIN CHARACTERS</span>
              <h2>Key Connections</h2>
              <p>
                Discover the central character connections revealed in GTA VI.
              </p>
            </div>

            <div className="relationships-grid">
              <article className="relationship-card">
                <span className="relationship-label">CENTRAL RELATIONSHIP</span>
                <h3>Jason Duval & Lucia Caminos</h3>
                <p>
                  Jason and Lucia are the central duo of GTA VI. Their close
                  partnership places trust, loyalty, and shared decisions at
                  the heart of their story.
                </p>
                <div className="relationship-links">
                  <Link href="/characters/jason">Jason Profile →</Link>
                  <Link href="/characters/lucia">Lucia Profile →</Link>
                </div>
              </article>

              <article className="relationship-card">
                <span className="relationship-label">SUPPORTING CAST</span>
                <h3>Supporting Characters</h3>
                <p>
                  Leonida is home to a wider cast of characters whose
                  connections help shape the world and its stories.
                </p>
                <Link href="/characters/supporting">
                  Explore Supporting Cast →
                </Link>
              </article>
            </div>
          </section>

          <section className="relationships-note">
            <span className="section-eyebrow">INFORMATION POLICY</span>
            <h2>Verified Character Connections</h2>
            <p>
              This page focuses on publicly revealed information. Unconfirmed
              relationships and story theories are not presented as official
              facts.
            </p>
          </section>
        </div>
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}