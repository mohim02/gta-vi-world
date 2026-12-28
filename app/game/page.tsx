import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";

export default function GameOverviewPage() {
  return (
    <div className="min-h-screen ambient-background">
      <MainHeader />

      <div className="breadcrumb">
        <a href="/">Home</a>
        <span> / Game Overview</span>
      </div>

      <main className="game-overview-page">
        <section className="game-overview-hero">
          <span className="welcome-eyebrow">THE WORLD OF GRAND THEFT AUTO VI</span>

          <h1>
            GRAND THEFT
            <span> AUTO VI</span>
          </h1>

          <p>
            Discover the world, story, characters and gameplay of
            Grand Theft Auto VI.
          </p>

          <a href="#game-overview-details" className="game-overview-button">
            EXPLORE THE GAME ↓
          </a>
        </section>

        <section
          className="game-overview-details"
          id="game-overview-details"
        >
          <div className="game-overview-heading">
            <span className="welcome-eyebrow">GAME INTRODUCTION</span>
            <h2>WELCOME TO <span>GTA VI</span></h2>
          </div>

          <div className="game-overview-description">
            <p>
              Grand Theft Auto VI is an upcoming open-world action-adventure
              game developed by Rockstar Games.
            </p>

            <p>
              The game takes players to the fictional state of Leonida,
              featuring Vice City and surrounding environments inspired
              by the state of Florida.
            </p>

            <p>
              Players will experience a new story centered on Jason Duval
              and Lucia Caminos, alongside a world filled with diverse
              locations, characters and activities.
            </p>
          </div>
        </section>

        <section className="game-overview-features">
          <div className="game-overview-heading">
            <span className="welcome-eyebrow">EXPLORE THE EXPERIENCE</span>
            <h2>DISCOVER <span>EVERYTHING</span></h2>
          </div>

          <div className="game-overview-grid">
            <article className="game-overview-card">
              <span>01</span>
              <h3>STORY & CHARACTERS</h3>
              <p>Discover the story and people of GTA VI.</p>
              <a href="/characters">Explore Characters →</a>
            </article>

            <article className="game-overview-card">
              <span>02</span>
              <h3>WORLD & LOCATIONS</h3>
              <p>Explore Leonida, Vice City and surrounding areas.</p>
              <a href="/map">Explore Locations →</a>
            </article>

            <article className="game-overview-card">
              <span>03</span>
              <h3>VEHICLES & GAMEPLAY</h3>
              <p>Discover vehicles and gameplay information.</p>
              <a href="/vehicles">Explore Vehicles →</a>
            </article>
          </div>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}