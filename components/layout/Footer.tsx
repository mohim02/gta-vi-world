import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h2>GTA VI WORLD</h2>
          <p>Explore. Discover. Master the World.</p>
          <p>
            Your independent destination for GTA VI information,
            guides and discoveries.
          </p>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <Link href="/">Home</Link>
          <Link href="/#characters">Characters</Link>
          <Link href="/#locations">Locations</Link>
          <Link href="/#vehicles">Vehicles</Link>
          <Link href="/#guides">Guides</Link>
        </div>

        <div className="footer-links">
          <h3>Information</h3>
          <Link href="/#news">Latest News</Link>
          <Link href="/#about">About Us</Link>
          <Link href="/#contact">Contact</Link>
        </div>
      </div>

      <div className="footer-bottom">
       <p>© 2026 GTA VI WORLD. All rights reserved.</p>
        <p>
          GTA VI WORLD is an independent fan-made website and is not
          affiliated with Rockstar Games.
        </p>
      </div>
    </footer>
  );
}