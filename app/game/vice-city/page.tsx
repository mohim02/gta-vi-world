
import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";

export default function ViceCityPage() {
  return (
    <div className="min-h-screen ambient-background">
      <MainHeader />

      <main className="vice-city-page">
        <div className="vice-city-container">
          <div className="vice-city-breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <a href="/game">Game Overview</a>
            <span>/</span>
            <a href="/game/leonida">Leonida</a>
            <span>/</span>
            <span>Vice City</span>
          </div>

          <section className="vice-city-hero">
            <span className="vice-city-eyebrow">WELCOME TO</span>
            <h1>VICE <span>CITY</span></h1>
            <p>
              A vibrant coastal metropolis in the fictional state of Leonida.
              Discover the city at the heart of Grand Theft Auto VI.
            </p>
            <a href="/game/leonida" className="vice-city-button">
              EXPLORE LEONIDA
            </a>
          </section>

          <section className="vice-city-intro">
            <span className="vice-city-eyebrow">THE CITY EXPERIENCE</span>
            <h2>Where Every Street Has a Story</h2>
            <p>
              Vice City is inspired by Miami, Florida. Its identity brings
              together coastal scenery, urban neighborhoods and a distinctive
              city atmosphere. It is one of the major locations in GTA VI.
            </p>
          </section>

          <section className="vice-city-grid">
            <article className="vice-city-card">
              <span>01 / COASTLINE</span>
              <h3>Oceanfront Views</h3>
              <p>
                Explore the city's coastal character, waterfront scenery
                and beachside surroundings.
              </p>
            </article>

            <article className="vice-city-card">
              <span>02 / CITY LIFE</span>
              <h3>Urban Districts</h3>
              <p>
                Discover varied neighborhoods, busy streets and the
                atmosphere of a modern coastal city.
              </p>
            </article>

            <article className="vice-city-card">
              <span>03 / CULTURE</span>
              <h3>Local Identity</h3>
              <p>
                Vice City reflects a colorful mix of architecture,
                entertainment and local culture.
              </p>
            </article>

            <article className="vice-city-card">
              <span>04 / NIGHTLIFE</span>
              <h3>After Dark</h3>
              <p>
                The city is known for its lively entertainment atmosphere
                and distinctive nighttime character.
              </p>
            </article>
          </section>

          <section className="vice-city-note">
            <h2>Part of a Bigger World</h2>
            <p>
              Vice City is one part of Leonida. Explore the wider state
              to discover more of the environments featured in GTA VI.
            </p>
            <a href="/game/leonida">Discover Leonida →</a>
          </section>
        </div>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
