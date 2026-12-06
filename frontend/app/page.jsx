
import Link from "next/link";
import {
  Search,
  ArrowRight,
  ShieldCheck,
  Clock3,
  Star,
  Wrench,
  Zap,
  Sparkles,
  HeartPulse,
  Truck,
  Paintbrush,
 Home as HomeIcon,
  CheckCircle2,
  Headset,
  Menu
} from "lucide-react";
import "./home.css";

const categories = [
  { name: "Home Cleaning", icon: Sparkles, color: "lavender" },
  { name: "Electrician", icon: Zap, color: "yellow" },
  { name: "Plumbing", icon: Wrench, color: "blue" },
  { name: "Healthcare", icon: HeartPulse, color: "pink" },
  { name: "Painting", icon: Paintbrush, color: "orange" },
  { name: "Moving Services", icon: Truck, color: "green" },
];

const services = [
  {
    name: "Home Deep Cleaning",
    category: "Cleaning",
    price: "From Rs. 2,500",
    rating: "4.9",
    icon: Sparkles,
    color: "lavender",
    description: "Professional cleaning for your home."
  },
  {
    name: "Electrical Repair",
    category: "Electrician",
    price: "From Rs. 1,000",
    rating: "4.8",
    icon: Zap,
    color: "yellow",
    description: "Safe and reliable electrical services."
  },
  {
    name: "Plumbing Service",
    category: "Plumbing",
    price: "From Rs. 1,500",
    rating: "4.9",
    icon: Wrench,
    color: "blue",
    description: "Quick solutions for plumbing problems."
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "Verified Professionals",
    description: "Find service providers reviewed and verified by our admin team."
  },
  {
    icon: Clock3,
    title: "Easy Booking",
    description: "Request a service and follow its progress from your dashboard."
  },
  {
    icon: Headset,
    title: "Reliable Support",
    description: "Stay connected with updates and notifications throughout your booking."
  }
];

export default function Home() {
  return (
    <main className="sahulat-page">
      <nav className="sahulat-navbar">
        <Link href="/" className="sahulat-logo">
          <span className="logo-symbol">S</span>
          <span>Sahulat<span className="logo-dot">.</span></span>
        </Link>

        <div className="navbar-links">
          <Link href="#services">Services</Link>
          <Link href="#how-it-works">How it works</Link>
          <Link href="#why-sahulat">Why Sahulat</Link>
        </div>

        <div className="navbar-actions">
          <Link href="/login" className="login-link">Log in</Link>
          <Link href="/signup" className="navbar-cta">
            Get Started <ArrowRight size={16} />
          </Link>
        </div>

        <Link href="/login" className="mobile-menu">
          <Menu size={23} />
        </Link>
      </nav>

      <section className="sahulat-hero">
        <div className="hero-left">
          <div className="hero-pill">
            <span className="status-dot" />
            YOUR EVERYDAY SERVICES, SIMPLIFIED
          </div>

          <h1>
            Life gets busy.
            <br />
            <span>We've got you.</span>
          </h1>

          <p className="hero-description">
            From home repairs to healthcare, find trusted professionals
            for all your everyday needs. Book a service without the hassle.
          </p>

          <div className="hero-search">
            <Search size={21} />
            <span>What service do you need today?</span>
            <Link href="#services" className="search-button">
              Explore <ArrowRight size={17} />
            </Link>
          </div>

          <div className="hero-trust">
            <div className="trust-item">
              <ShieldCheck size={17} />
              Trusted professionals
            </div>
            <div className="trust-item">
              <CheckCircle2 size={17} />
              Simple booking
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-background" />

          <div className="visual-top-card">
            <span className="visual-icon"><HomeIcon size={20} /></span>
            <div>
              <strong>Home services</strong>
              <p>Everything in one place</p>
            </div>
            <CheckCircle2 className="visual-check" size={20} />
          </div>

          <div className="visual-main">
            <div className="visual-circle">
<HomeIcon size={65} strokeWidth={1.2} />
            </div>
            <span className="visual-label">YOUR HOME, OUR PRIORITY</span>
            <h3>Help is closer than you think.</h3>
            <p>Find the right professional for every task.</p>
            <div className="visual-decoration">
              <span>✦</span>
              <span>✧</span>
              <span>✦</span>
            </div>
          </div>

          <div className="visual-bottom-card">
            <div className="avatar-stack">
              <span>👨‍🔧</span>
              <span>👩‍⚕️</span>
              <span>👨‍💼</span>
            </div>
            <div>
              <strong>Multiple services</strong>
              <p>One simple platform</p>
            </div>
          </div>
        </div>
      </section>

      <section className="categories-section" id="services">
        <div className="section-heading">
          <div>
            <span className="eyebrow">EXPLORE OUR SERVICES</span>
            <h2>What do you need help with?</h2>
            <p>Find the right service for your everyday needs.</p>
          </div>
          <Link href="/signup" className="text-link">
            Explore all services <ArrowRight size={17} />
          </Link>
        </div>

        <div className="category-grid">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                href="/signup"
                className="category-card"
                key={category.name}
              >
                <div className={`category-icon ${category.color}`}>
                  <Icon size={27} strokeWidth={1.8} />
                </div>
                <strong>{category.name}</strong>
                <ArrowRight className="category-arrow" size={18} />
              </Link>
            );
          })}
        </div>
      </section>

      <section className="popular-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">POPULAR RIGHT NOW</span>
            <h2>Services people love.</h2>
            <p>Discover some of the services available on Sahulat.</p>
          </div>
          <Link href="/signup" className="text-link">
            View all <ArrowRight size={17} />
          </Link>
        </div>

        <div className="service-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article className="service-card" key={service.name}>
                <div className={`service-art ${service.color}`}>
                  <Icon size={66} strokeWidth={1.2} />
                  <span className="service-art-tag">SAHULAT SERVICE</span>
                </div>

                <div className="service-info">
                  <div className="service-category">{service.category}</div>
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>

                  <div className="service-meta">
                    <span><Star size={15} fill="currentColor" /> {service.rating}</span>
                    <strong>{service.price}</strong>
                  </div>

                  <Link href="/signup" className="service-book">
                    Book this service <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="how-section" id="how-it-works">
        <div className="how-heading">
          <span className="eyebrow">SIMPLE AS 1, 2, 3</span>
          <h2>Getting help is easy.</h2>
          <p>Three simple steps to get the service you need.</p>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <span className="step-number">01</span>
            <div className="step-icon"><Search size={27} /></div>
            <h3>Find a service</h3>
            <p>Explore available services and choose what you need.</p>
          </div>

          <div className="step-card">
            <span className="step-number">02</span>
            <div className="step-icon"><Clock3 size={27} /></div>
            <h3>Book your service</h3>
            <p>Send a booking request and wait for provider confirmation.</p>
          </div>

          <div className="step-card">
            <span className="step-number">03</span>
            <div className="step-icon"><CheckCircle2 size={27} /></div>
            <h3>Get it done</h3>
            <p>Track your booking and receive status updates.</p>
          </div>
        </div>
      </section>

      <section className="benefits-section" id="why-sahulat">
        <div className="benefits-heading">
          <span className="eyebrow">THE SAHULAT DIFFERENCE</span>
          <h2>Convenience you can count on.</h2>
          <p>Designed to make finding and booking services easier.</p>
        </div>

        <div className="benefits-grid">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <article className="benefit-card" key={benefit.title}>
                <div className="benefit-icon"><Icon size={25} /></div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="provider-cta">
        <div>
          <span className="eyebrow">GROW WITH SAHULAT</span>
          <h2>Are you a service professional?</h2>
          <p>Join our provider community and connect with customers who need your skills.</p>
        </div>
        <Link href="/signup" className="provider-button">
          Become a Provider <ArrowRight size={18} />
        </Link>
      </section>

      <footer className="sahulat-footer">
        <div className="footer-main">
          <Link href="/" className="sahulat-logo">
            <span className="logo-symbol">S</span>
            <span>Sahulat<span className="logo-dot">.</span></span>
          </Link>
          <p>Making everyday services simpler, one booking at a time.</p>
        </div>

        <div className="footer-links">
          <Link href="#services">Services</Link>
          <Link href="#how-it-works">How it works</Link>
          <Link href="/login">Login</Link>
          <Link href="/signup">Create account</Link>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Sahulat. All rights reserved.</span>
          <span>Made for easier everyday living.</span>
        </div>
      </footer>
    </main>
  );
}
