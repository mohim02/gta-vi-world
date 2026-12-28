
import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";

export default function GameSettingPage() {
  return (
    <div className="min-h-screen ambient-background">
      <MainHeader />

      <main className="game-setting-page">
        <div className="game-setting-container">
          <div className="game-setting-breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <a href="/game">Game Overview</a>
            <span>/</span>
            <span>Game Setting</span>
          </div>

          <section className="game-setting-hero">
            <span className="game-setting-eyebrow">THE WORLD OF GTA VI</span>
            <h1>WELCOME TO <span>LEONIDA</span></h1>
            <p>
              Discover the diverse world of Grand Theft Auto VI, from vibrant
              city streets to quiet coastal communities and vast natural
              landscapes.
            </p>
            <a href="/game/leonida" className="game-setting-button">
              EXPLORE LEONIDA
            </a>
          </section>

          <section className="game-setting-section">
            <span className="game-setting-eyebrow">A WORLD OF CONTRASTS</span>
            <h2>A Living, Breathing World</h2>
            <p>
              GTA VI takes place in the fictional state of Leonida, inspired
              by the landscapes and atmosphere of Florida. Its world brings
              together urban environments, coastal areas, waterways and
              countryside.
            </p>
          </section>

          <section className="game-setting-grid">
            <article className="game-setting-card">
              <span>01 / CITY LIFE</span>
              <h3>Urban Environments</h3>
              <p>
                Explore busy streets, distinctive neighborhoods and the
                energy of modern city life.
              </p>
            </article>

            <article className="game-setting-card">
              <span>02 / COASTAL LIFE</span>
              <h3>Coastal Landscapes</h3>
              <p>
                Discover beaches, waterfront communities and scenic coastal
                surroundings.
              </p>
            </article>

            <article className="game-setting-card">
              <span>03 / NATURAL WORLD</span>
              <h3>Beyond the City</h3>
              <p>
                The wider setting includes natural landscapes and quieter
                places beyond the urban areas.
              </p>
            </article>
          </section>

          <section className="game-setting-note">
            <h2>Explore the Setting</h2>
            <p>
              This page covers the broad setting of GTA VI. More detailed
              information about Leonida and Vice City will be available in
              their dedicated sections.
            </p>
          </section>
        </div>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
