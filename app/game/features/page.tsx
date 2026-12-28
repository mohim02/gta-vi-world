
import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";

export default function GameFeaturesPage() {
  return (
    <div className="min-h-screen ambient-background">
      <MainHeader />

      <main className="game-features-page">
        <div className="game-features-container">
          <div className="game-features-breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <a href="/game">Game Overview</a>
            <span>/</span>
            <span>Game Features</span>
          </div>

          <section className="game-features-hero">
            <span className="game-features-eyebrow">
              DISCOVER THE EXPERIENCE
            </span>
            <h1>BUILT FOR A <span>NEW ERA</span></h1>
            <p>
              Discover the confirmed highlights of Grand Theft Auto VI,
              from its dual-protagonist story to the diverse world of Leonida.
            </p>
            <a href="#features" className="game-features-button">
              EXPLORE FEATURES
            </a>
          </section>

          <section className="game-features-intro" id="features">
            <span className="game-features-eyebrow">
              WHAT MAKES GTA VI
            </span>
            <h2>A New Grand Theft Auto Experience</h2>
            <p>
              GTA VI brings together a new story, memorable characters,
              distinctive locations and an immersive presentation.
              Explore the highlights revealed by Rockstar Games.
            </p>
          </section>

          <section className="game-features-grid">
            <article className="game-features-card">
              <span>01 / STORY</span>
              <h3>Two Main Characters</h3>
              <p>
                Follow Jason Duval and Lucia Caminos as their lives become
                connected through a dangerous situation across Leonida.
              </p>
              <a href="/game/story">Explore the Story →</a>
            </article>

            <article className="game-features-card">
              <span>02 / OPEN WORLD</span>
              <h3>The State of Leonida</h3>
              <p>
                Discover a fictional state inspired by Florida, featuring
                Vice City and a variety of surrounding environments.
              </p>
              <a href="/game/leonida">Explore Leonida →</a>
            </article>

            <article className="game-features-card">
              <span>03 / LOCATIONS</span>
              <h3>Vice City</h3>
              <p>
                Experience the coastal city that stands at the heart of
                GTA VI, with its own distinctive identity and atmosphere.
              </p>
              <a href="/game/vice-city">Explore Vice City →</a>
            </article>

            <article className="game-features-card">
              <span>04 / AUDIO</span>
              <h3>Music & Radio</h3>
              <p>
                Discover the in-game radio, official soundtrack and original
                score featured in the GTA VI experience.
              </p>
            </article>

            <article className="game-features-card">
              <span>05 / PRESENTATION</span>
              <h3>Visual World</h3>
              <p>
                Explore the environments and visual details revealed through
                official trailers, screenshots and media.
              </p>
              <a
                href="https://www.rockstargames.com/VI/media"
                target="_blank"
                rel="noreferrer"
              >
                Official Media →
              </a>
            </article>

            <article className="game-features-card">
              <span>06 / EXPLORATION</span>
              <h3>Vice City & Beyond</h3>
              <p>
                Look beyond the city and discover more of Leonida through
                the locations shown in Rockstar's official media.
              </p>
              <a href="/game/setting">Explore the Setting →</a>
            </article>
          </section>

          <section className="game-features-note">
            <h2>More to Discover</h2>
            <p>
              This feature guide focuses on officially revealed information.
              Detailed gameplay systems and mechanics should only be added
              when they are confirmed by Rockstar Games.
            </p>
            <a
              href="https://www.rockstargames.com/VI"
              target="_blank"
              rel="noreferrer"
            >
              Visit Rockstar's Official GTA VI Website →
            </a>
          </section>
        </div>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
