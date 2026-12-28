import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";

export default function DevelopmentPage() {
  return (
    <div className="min-h-screen">
      <MainHeader />

      <main className="game-development-page">
        <div className="game-development-container">
          <nav className="game-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <a href="/game">Game Overview</a>
            <span>/</span>
            <span>Development</span>
          </nav>

          <section className="game-development-hero">
            <span className="game-section-label">
              BEHIND THE DEVELOPMENT
            </span>
            <h1>BUILT BY ROCKSTAR</h1>
            <p>
              Explore the publicly confirmed milestones behind
              Grand Theft Auto VI and follow its journey from
              development confirmation to launch.
            </p>
          </section>

          <section className="game-development-intro">
            <span className="game-section-label">THE JOURNEY</span>
            <h2>A NEW CHAPTER IN GRAND THEFT AUTO</h2>
            <p>
              Rockstar Games confirmed that active development on
              the next Grand Theft Auto entry was well underway
              in February 2022. Since then, the studio has shared
              official trailers, information and updates with players.
            </p>
          </section>

          <section className="game-development-timeline">
            <h2>OFFICIAL DEVELOPMENT TIMELINE</h2>

            <article className="game-development-event">
              <span className="game-development-year">2022</span>
              <div>
                <h3>Development Confirmed</h3>
                <p>
                  Rockstar publicly confirmed that active development
                  on the next Grand Theft Auto game was well underway.
                </p>
              </div>
            </article>

            <article className="game-development-event">
              <span className="game-development-year">2023</span>
              <div>
                <h3>First Official Trailer</h3>
                <p>
                  Trailer 1 introduced Grand Theft Auto VI, Lucia,
                  Vice City and the state of Leonida to the world.
                </p>
                <a
                  href="https://www.rockstargames.com/newswire/article/8978kok9385a82/grand-theft-auto-vi-watch-trailer-1-now/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Read Rockstar Announcement →
                </a>
              </div>
            </article>

            <article className="game-development-event">
              <span className="game-development-year">2025</span>
              <div>
                <h3>Second Official Trailer</h3>
                <p>
                  Rockstar released Trailer 2, sharing another
                  official look at the characters and world of GTA VI.
                </p>
              </div>
            </article>

            <article className="game-development-event">
              <span className="game-development-year">2026</span>
              <div>
                <h3>Global Launch</h3>
                <p>
                  Grand Theft Auto VI launched on PlayStation 5
                  and Xbox Series X|S on November 19, 2026.
                </p>
                <a href="/game/release">
                  Explore Release Information →
                </a>
              </div>
            </article>
          </section>

          <section className="game-development-facts">
            <h2>WHAT IS OFFICIALLY KNOWN?</h2>
            <div className="game-development-facts-grid">
              <article>
                <h3>Developer</h3>
                <p>Rockstar Games</p>
              </article>

              <article>
                <h3>Game Series</h3>
                <p>Grand Theft Auto</p>
              </article>

              <article>
                <h3>Setting</h3>
                <p>Leonida, including Vice City</p>
              </article>

              <article>
                <h3>Platforms</h3>
                <p>PlayStation 5 and Xbox Series X|S</p>
              </article>
            </div>
          </section>

          <section className="game-development-note">
            <h2>Our Information Policy</h2>
            <p>
              We distinguish official announcements from rumors,
              speculation and unverified reports. Development details
              are added only when reliable information is available.
            </p>
            <a
              href="https://www.rockstargames.com/VI"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Rockstar Games →
            </a>
          </section>
        </div>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}