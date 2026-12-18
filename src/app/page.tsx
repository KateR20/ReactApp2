import Link from "next/link";

// Home page introducing my web development business
export default function Home() {
  return (
    <main>

      {/* Main hero section */}
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">HELLO, I&apos;M KATE REDMAN</p>

          <h1>
            Turning ideas into
            <span className="gradient-text"> digital experiences.</span>
          </h1>

          <p className="hero-description">
            Web developer, creative thinker and small business
            website designer based in Dundas, Ontario.
            I build websites that bring businesses to life online.
          </p>

          {/* Links to other portfolio pages */}
          <div className="hero-buttons">
            <Link href="/projects" className="btn-primary">
              View My Work
            </Link>

            <Link href="/contact" className="btn-secondary">
              Get In Touch
            </Link>
          </div>
        </div>

        {/* Brand illustration */}
        <div className="hero-art" aria-hidden="true">
          <span>🕷️</span>
        </div>
      </section>

      {/* Overview of my services */}
      <section className="section">
        <h2>What I Do</h2>

        <div className="card-grid">
          <article className="card">
            <span className="card-icon">🎨</span>
            <h3>Web Design</h3>
            <p>
              Creative, modern designs tailored to your brand.
            </p>
          </article>

          <article className="card">
            <span className="card-icon">💻</span>
            <h3>Web Development</h3>
            <p>
              Responsive, functional websites built with modern
              technologies.
            </p>
          </article>

          <article className="card">
            <span className="card-icon">🚀</span>
            <h3>Small Business Websites</h3>
            <p>
              Helping small businesses establish and grow their
              online presence.
            </p>
          </article>
        </div>
      </section>

    </main>
  );
}