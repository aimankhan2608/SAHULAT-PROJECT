

import Link from "next/link";
import "./home.css";

export default function Home() {
  return (
    <main className="home-page">
      <nav className="home-navbar">
        <Link href="/" className="home-logo">
          <span className="logo-icon">B</span>
          <span>BookNest</span>
        </Link>

        <div className="home-nav-links">
          <Link href="#features">Features</Link>
          <Link href="/login" className="nav-login">
            Login
          </Link>
          <Link href="/signup" className="nav-signup">
            Sign Up
          </Link>
        </div>
      </nav>

      <section className="home-hero">
        <div className="hero-content">
          <span className="hero-badge">
            YOUR DIGITAL LIBRARY
          </span>

          <h1>
            Every book.
            <br />
            <span>A new adventure.</span>
          </h1>

          <p>
            Discover your next favorite book, explore a world
            of knowledge, and manage your library experience
            with BookNest.
          </p>

          <div className="hero-buttons">
            <Link href="/signup" className="primary-btn">
              Get Started <span>→</span>
            </Link>

            <Link href="/login" className="secondary-btn">
              Login to Account
            </Link>
          </div>

          <div className="hero-note">
            <span className="note-dot" />
            Your next chapter starts here.
          </div>
        </div>

        <div className="hero-art">
          <div className="art-glow" />

          <div className="book book-back">
            <span>THE ART OF</span>
            <strong>LEARNING</strong>
          </div>

          <div className="book book-middle">
            <span>EXPLORE</span>
            <strong>NEW WORLDS</strong>
          </div>

          <div className="book book-front">
            <span>BOOKNEST</span>
            <strong>READ.</strong>
            <strong>GROW.</strong>
            <strong>REPEAT.</strong>
            <div className="book-decoration">✳</div>
          </div>

          <div className="floating-card">
            <span className="floating-icon">✦</span>
            <div>
              <strong>Find your next read</strong>
              <p>One page at a time.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="home-features" id="features">
        <div className="features-heading">
          <span>WHY BOOKNEST?</span>
          <h2>Your library, made simple.</h2>
          <p>
            Everything you need for a better reading experience.
          </p>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <div className="feature-icon">⌕</div>
            <h3>Explore Books</h3>
            <p>
              Browse the collection and discover books that
              match your interests.
            </p>
          </article>

          <article className="feature-card">
            <div className="feature-icon">↗</div>
            <h3>Easy Requests</h3>
            <p>
              Request a book and track its status while
              the library admin reviews it.
            </p>
          </article>

          <article className="feature-card">
            <div className="feature-icon">▤</div>
            <h3>Track Your Books</h3>
            <p>
              Keep track of approved issues, due dates,
              and returned books in one place.
            </p>
          </article>
        </div>
      </section>

      <section className="home-cta">
        <div>
          <span>READY TO BEGIN?</span>
          <h2>Your next favorite book is waiting.</h2>
        </div>
        <Link href="/signup" className="primary-btn">
          Join BookNest →
        </Link>
      </section>

      <footer className="home-footer">
        <Link href="/" className="home-logo">
          <span className="logo-icon">B</span>
          <span>BookNest</span>
        </Link>
        <p>Read more. Discover more. Grow more.</p>
        <span>© {new Date().getFullYear()} BookNest</span>
      </footer>
    </main>
  );
}
