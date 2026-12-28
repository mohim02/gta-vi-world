import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";
export default function Home() {
  return (
    <div className="min-h-screen ambient-background">
      <MainHeader />
      <div className="breadcrumb">
  <span>Home</span>
</div>
     
     <main className="homepage-main">
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-eyebrow">
            THE ULTIMATE GTA VI FAN EXPERIENCE
          </span>

          <h1>
            WELCOME TO
            <span> GTA VI WORLD</span>
          </h1>

          <p>
            Explore. Discover. Master the World.
            Your ultimate destination for GTA VI characters,
            locations, vehicles, news and gameplay guides.
          </p>

          <div className="hero-actions">
            <a href="#game-overview" className="hero-primary-button">
              Explore the World
            </a>

            <a href="#guides" className="hero-secondary-button">
              Explore Guides
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-glow" />
          <div className="hero-orbit hero-orbit-one" />
          <div className="hero-orbit hero-orbit-two" />
          <span className="hero-visual-text">VI</span>
          <img
            src="/images/gta-vi-featured.png"
            alt="GTA VI cinematic featured artwork"
            className="hero-featured-artwork"
          />
        </div>

        <div className="hero-scroll-indicator">
          SCROLL TO EXPLORE
        </div>
      </section>

      <section className="welcome-section">
        <div className="welcome-content">
          <span className="welcome-eyebrow">
            DISCOVER THE WORLD OF GTA VI
          </span>

          <h2>
            EVERYTHING ABOUT
            <span> GTA VI, IN ONE PLACE.</span>
          </h2>

          <p>
            Welcome to GTA VI WORLD — your independent fan destination
            to explore characters, discover locations, learn about vehicles,
            follow the latest updates and master the game with helpful guides.
          </p>
        </div>
      </section>

      <section className="game-overview-section" id="game-overview">
        <div className="game-overview-header">
          <span className="welcome-eyebrow">THE NEXT GRAND ADVENTURE</span>
          <h2>GRAND THEFT AUTO <span>VI</span></h2>
          <p>
            Discover the next evolution of the Grand Theft Auto universe.
            Explore Vice City, meet unforgettable characters and experience
            a world full of stories, adventures and possibilities.
          </p>
        </div>

        <div className="game-overview-grid">
          <div className="game-overview-card">
            <span>01</span>
            <h3>VICE CITY</h3>
            <p>Explore a vibrant world inspired by the state of Leonida.</p>
          </div>

          <div className="game-overview-card">
            <span>02</span>
            <h3>CHARACTERS</h3>
            <p>Discover the people and stories that shape GTA VI.</p>
          </div>

          <div className="game-overview-card">
            <span>03</span>
            <h3>OPEN WORLD</h3>
            <p>Explore an expansive world filled with activities and discoveries.</p>
          </div>
        </div>
      </section>
         <section className="featured-characters-section" id="characters">
        <div className="featured-characters-header">
          <span className="welcome-eyebrow">MEET THE MAIN CAST</span>
          <h2>FEATURED <span>CHARACTERS</span></h2>
          <p>
            Discover the key personalities and stories behind GTA VI.
          </p>
        </div>

        <div className="featured-characters-grid">
          <div className="featured-character-card">
            <div className="character-image">
  <img
    src="/images/jason-duval.png"
    alt="Jason Duval"
  />
</div>
            <h3>JASON DUVAL</h3>
            <p>Explore Jason's story and background.</p>
          </div>

          <div className="featured-character-card">
            <div className="character-image">
  <img
    src="/images/lucia-caminos.png"
    alt="Lucia Caminos"
  />
</div>
            <h3>LUCIA CAMINOS</h3>
            <p>Discover Lucia's story and journey.</p>
          </div>
        </div>
      </section>
          <section className="featured-locations-section" id="locations">
        <div className="featured-locations-header">
          <span className="welcome-eyebrow">EXPLORE LEONIDA</span>
          <h2>FEATURED <span>LOCATIONS</span></h2>
          <p>
            Discover the iconic places and diverse landscapes of GTA VI.
          </p>
        </div>

        <div className="featured-locations-grid">
          <div className="featured-location-card">
            <div className="location-image vice-city-image">
              <span>VICE CITY</span>
            </div>
            <h3>VICE CITY</h3>
            <p>Explore the vibrant streets and neon nightlife.</p>
          </div>

          <div className="featured-location-card">
            <div className="location-image leonida-keys-image">
              <span>LEONIDA KEYS</span>
            </div>
            <h3>LEONIDA KEYS</h3>
            <p>Discover the beautiful island landscapes.</p>
          </div>

          <div className="featured-location-card">
            <div className="location-image grassrivers-image">
              <span>GRASSRIVERS</span>
            </div>
            <h3>GRASSRIVERS</h3>
            <p>Explore the wetlands and wild landscapes.</p>
          </div>
        </div>
      </section>
          <section className="popular-guides-section" id="guides">
        <div className="popular-guides-header">
          <span className="welcome-eyebrow">MASTER YOUR ADVENTURE</span>
          <h2>POPULAR <span>GUIDES</span></h2>
          <p>
            Helpful guides to explore GTA VI and make the most of your journey.
          </p>
        </div>

        <div className="popular-guides-grid">
          <div className="popular-guide-card">
            <span className="guide-number">01</span>
            <h3>BEGINNER'S GUIDE</h3>
            <p>Start your GTA VI journey with the essential things to know.</p>
            <a href="/guides">Explore Guide →</a>
          </div>

          <div className="popular-guide-card">
            <span className="guide-number">02</span>
            <h3>CHARACTER GUIDE</h3>
            <p>Learn about Jason, Lucia and their stories.</p>
            <a href="/guides">Explore Guide →</a>
          </div>

          <div className="popular-guide-card">
            <span className="guide-number">03</span>
            <h3>WORLD EXPLORATION</h3>
            <p>Discover the places and regions across Leonida.</p>
            <a href="/guides">Explore Guide →</a>
          </div>
        </div>
      </section>
          <section className="latest-news-section" id="news">
        <div className="latest-news-header">
          <span className="welcome-eyebrow">STAY UP TO DATE</span>
          <h2>LATEST <span>NEWS</span></h2>
          <p>
            Follow the latest announcements and updates about GTA VI.
          </p>
        </div>

        <div className="latest-news-grid">
          <article className="latest-news-card">
            <span className="news-category">GAME UPDATES</span>
            <h3>GTA VI — OFFICIAL UPDATES</h3>
            <p>
              Stay informed about official announcements and important game updates.
            </p>
            <a href="/news">Read More →</a>
          </article>

          <article className="latest-news-card">
            <span className="news-category">GAME WORLD</span>
            <h3>EXPLORE THE WORLD OF LEONIDA</h3>
            <p>
              Discover the locations, characters and world of GTA VI.
            </p>
            <a href="/news">Read More →</a>
          </article>

          <article className="latest-news-card">
            <span className="news-category">COMMUNITY</span>
            <h3>GTA VI COMMUNITY UPDATES</h3>
            <p>
              Catch up on important community discussions and discoveries.
            </p>
            <a href="/news">Read More →</a>
          </article>
        </div>
      </section>
          <section className="latest-updates-section" id="updates">
        <div className="latest-updates-header">
          <span className="welcome-eyebrow">WHAT'S NEW</span>
          <h2>LATEST <span>UPDATES</span></h2>
          <p>
            Keep track of important GTA VI news, announcements and discoveries.
          </p>
        </div>

        <div className="latest-updates-grid">
          <article className="latest-update-card">
            <span className="update-status">GAME DEVELOPMENT</span>
            <h3>DEVELOPMENT UPDATES</h3>
            <p>
              Follow important development announcements and verified information.
            </p>
          </article>

          <article className="latest-update-card">
            <span className="update-status">WORLD & FEATURES</span>
            <h3>WORLD DISCOVERIES</h3>
            <p>
              Explore newly revealed details about the world of Leonida.
            </p>
          </article>

          <article className="latest-update-card">
            <span className="update-status">WEBSITE UPDATES</span>
            <h3>GTA VI WORLD NEWS</h3>
            <p>
              Stay updated with new guides, articles and features on our website.
            </p>
          </article>
        </div>
      </section>
          <section className="featured-vehicles-section" id="vehicles">
        <div className="featured-vehicles-header">
          <span className="welcome-eyebrow">EXPLORE THE GARAGE</span>
          <h2>FEATURED <span>VEHICLES</span></h2>
          <p>
            Discover the vehicles and rides of the GTA VI world.
          </p>
        </div>

        <div className="featured-vehicles-grid">
          <article className="featured-vehicle-card">
            <div className="vehicle-image sports-car-image">
              <span>01</span>
            </div>
            <h3>SPORTS CARS</h3>
            <p>Explore high-performance cars across Leonida.</p>
          </article>

          <article className="featured-vehicle-card">
            <div className="vehicle-image motorcycles-image">
              <span>02</span>
            </div>
            <h3>MOTORCYCLES</h3>
            <p>Discover motorcycles built for the open road.</p>
          </article>

          <article className="featured-vehicle-card">
            <div className="vehicle-image offroad-image">
              <span>03</span>
            </div>
            <h3>OFF-ROAD</h3>
            <p>Explore vehicles made for rugged terrain.</p>
          </article>
        </div>
      </section>
         <section className="gameplay-tutorials-section" id="tutorials">
        <div className="gameplay-tutorials-header">
          <span className="welcome-eyebrow">LEARN & MASTER</span>
          <h2>GAMEPLAY <span>TUTORIALS</span></h2>
          <p>
            Learn the basics and discover helpful gameplay tips for your GTA VI adventure.
          </p>
        </div>

        <div className="gameplay-tutorials-grid">
          <article className="gameplay-tutorial-card">
            <span className="tutorial-number">01</span>
            <span className="tutorial-category">BEGINNER</span>
            <h3>GETTING STARTED</h3>
            <p>
              Learn the essential basics before starting your journey.
            </p>
            <a href="/guides">Explore Tutorial →</a>
          </article>

          <article className="gameplay-tutorial-card">
            <span className="tutorial-number">02</span>
            <span className="tutorial-category">EXPLORATION</span>
            <h3>EXPLORE LEONIDA</h3>
            <p>
              Learn about exploration and discovering new locations.
            </p>
            <a href="/guides">Explore Tutorial →</a>
          </article>

          <article className="gameplay-tutorial-card">
            <span className="tutorial-number">03</span>
            <span className="tutorial-category">VEHICLES</span>
            <h3>VEHICLE BASICS</h3>
            <p>
              Discover helpful information about vehicles and driving.
            </p>
            <a href="/guides">Explore Tutorial →</a>
          </article>
        </div>
      </section>
          <section className="media-gallery-section" id="gallery">
        <div className="media-gallery-header">
          <span className="welcome-eyebrow">VISUAL EXPERIENCE</span>
          <h2>MEDIA <span>GALLERY</span></h2>
          <p>
            Explore cinematic visuals, characters and moments from the GTA VI world.
          </p>
        </div>

        <div className="media-gallery-grid">
          <div className="gallery-item gallery-featured">
            <img
              src="/images/gta-vi-featured.png"
              alt="GTA VI cinematic artwork"
            />
            <span>VICE CITY</span>
          </div>

          <div className="gallery-item">
            <img
              src="/images/featured-characters.png"
              alt="GTA VI character artwork"
            />
            <span>CHARACTERS</span>
          </div>

          <div className="gallery-item">
            <img
              src="/images/jason-duval.png"
              alt="Jason character artwork"
            />
            <span>JASON</span>
          </div>

          <div className="gallery-item">
            <img
              src="/images/lucia-caminos.png"
              alt="Lucia character artwork"
            />
            <span>LUCIA</span>
          </div>
        </div>

        <div className="gallery-view-all">
          <a href="/gallery">Explore Full Gallery →</a>
        </div>
      </section>
          <section className="community-preview-section" id="community">
        <div className="community-preview-header">
          <span className="welcome-eyebrow">JOIN THE EXPERIENCE</span>
          <h2>GTA VI <span>COMMUNITY</span></h2>
          <p>
            Connect with GTA VI fans, share discoveries and explore the game together.
          </p>
        </div>

        <div className="community-preview-grid">
          <article className="community-preview-card">
            <div className="community-icon">🌎</div>
            <h3>GLOBAL COMMUNITY</h3>
            <p>
              Discover a worldwide community of GTA VI enthusiasts.
            </p>
          </article>

          <article className="community-preview-card">
            <div className="community-icon">💡</div>
            <h3>SHARE DISCOVERIES</h3>
            <p>
              Explore interesting discoveries, theories and discussions.
            </p>
          </article>

          <article className="community-preview-card">
            <div className="community-icon">🎮</div>
            <h3>GAMING DISCUSSIONS</h3>
            <p>
              Talk about characters, locations, vehicles and gameplay.
            </p>
          </article>
        </div>
      </section>
          <section className="newsletter-preview-section" id="newsletter">
        <div className="newsletter-preview-content">
          <span className="welcome-eyebrow">STAY CONNECTED</span>
          <h2>NEVER MISS A <span>GTA VI UPDATE</span></h2>
          <p>
            Stay informed about GTA VI news, discoveries and new GTA VI WORLD content.
          </p>
          <div className="newsletter-coming-soon">
            NEWSLETTER — COMING SOON
          </div>
        </div>
      </section>
    
    </main>

    <Footer />
    <BackToTop />
    </div>
  );
}
