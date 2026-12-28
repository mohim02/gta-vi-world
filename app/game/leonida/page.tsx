
import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";

export default function LeonidaPage() {
  return (
    <div className="min-h-screen ambient-background">
      <MainHeader />

      <main className="leonida-page">
        <div className="leonida-container">
          <div className="leonida-breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <a href="/game">Game Overview</a>
            <span>/</span>
            <span>Leonida</span>
          </div>

          <section className="leonida-hero">
            <span className="leonida-eyebrow">THE STATE OF LEONIDA</span>
            <h1>BEYOND THE <span>ORDINARY</span></h1>
            <p>
              Welcome to Leonida — the fictional state that serves as the
              setting for Grand Theft Auto VI. Explore a world inspired by
              the diverse landscapes and atmosphere of Florida.
            </p>
            <a href="/game/vice-city" className="leonida-button">
              DISCOVER VICE CITY
            </a>
          </section>

          <section className="leonida-intro">
            <span className="leonida-eyebrow">EXPLORE THE STATE</span>
            <h2>A Diverse World Awaits</h2>
            <p>
              Leonida is more than a single city. Its setting brings together
              urban life, coastal communities, waterways and natural
              environments. Each area contributes to the wider world of GTA VI.
            </p>
          </section>

          <section className="leonida-grid">
            <article className="leonida-card">
              <span>01 / METROPOLIS</span>
              <h3>Vice City</h3>
              <p>
                A vibrant city known for its distinctive atmosphere,
                nightlife and coastal surroundings.
              </p>
              <a href="/game/vice-city">Explore Vice City →</a>
            </article>

            <article className="leonida-card">
              <span>02 / COASTLINES</span>
              <h3>Coastal Areas</h3>
              <p>
                Beaches, waterfront communities and scenic stretches
                contribute to Leonida's varied landscape.
              </p>
            </article>

            <article className="leonida-card">
              <span>03 / WILDERNESS</span>
              <h3>Natural Landscapes</h3>
              <p>
                Beyond developed areas, Leonida features natural settings
                that add variety to the game world.
              </p>
            </article>

            <article className="leonida-card">
              <span>04 / WATERWAYS</span>
              <h3>Rivers & Wetlands</h3>
              <p>
                Waterways and wetlands are part of the diverse environments
                shown in the world of GTA VI.
              </p>
            </article>
          </section>

          <section className="leonida-note">
            <h2>One State. Many Stories.</h2>
            <p>
              Leonida is the broader setting of GTA VI. Vice City is one of
              its key locations. More detailed location guides will be
              available in our dedicated sections.
            </p>
          </section>
        </div>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
