
"use client";

import "./user.css";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Search,
  CalendarDays,
  MessageCircle,
  UserRound,
  LogOut,
  MapPin,
  ArrowUpRight,
  Wrench,
  Sparkles,
  Clock3,
  ShieldCheck,
  Menu,
  X,
  Bell,
  ChevronRight,
} from "lucide-react";

const services = [
  {
    id: 1,
    name: "Home Cleaning",
    category: "Home",
    description: "Professional cleaning for your home and living spaces.",
    price: "From Rs. 2,000",
    icon: "🏠",
    color: "mint",
  },
  {
    id: 2,
    name: "AC Repair",
    category: "Repairs",
    description: "Inspection and repair services for air conditioners.",
    price: "From Rs. 1,500",
    icon: "❄️",
    color: "blue",
  },
  {
    id: 3,
    name: "Plumbing",
    category: "Repairs",
    description: "Help with leaks, pipes, taps and other plumbing issues.",
    price: "From Rs. 1,000",
    icon: "🔧",
    color: "orange",
  },
  {
    id: 4,
    name: "Electrical Work",
    category: "Repairs",
    description: "Electrical installation and maintenance assistance.",
    price: "From Rs. 1,200",
    icon: "⚡",
    color: "purple",
  },
  {
    id: 5,
    name: "Beauty Services",
    category: "Personal Care",
    description: "Personal grooming and beauty services at home.",
    price: "From Rs. 1,500",
    icon: "✨",
    color: "pink",
  },
  {
    id: 6,
    name: "Appliance Repair",
    category: "Repairs",
    description: "Support for common household appliance problems.",
    price: "From Rs. 1,800",
    icon: "🛠️",
    color: "yellow",
  },
];

const categories = ["All Services", "Home", "Repairs", "Personal Care"];

export default function UserDashboard() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Services");
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem("user");
      const token = localStorage.getItem("token");

      if (!savedUser || !token) {
        router.replace("/login");
        return;
      }

      const parsedUser = JSON.parse(savedUser);

      if (parsedUser.role !== "customer") {
        if (parsedUser.role === "provider") {
          router.replace("/provider/dashboard");
        } else if (parsedUser.role === "admin") {
          router.replace("/admin/dashboard");
        } else {
          router.replace("/login");
        }
        return;
      }

      setUser(parsedUser);
    } catch {
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      router.replace("/login");
    }
  }, [router]);

  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const matchesSearch =
        service.name.toLowerCase().includes(search.toLowerCase()) ||
        service.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All Services" || service.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("userId");
    localStorage.removeItem("user");
    router.replace("/login");
  }

  function changeTab(tab) {
    setActiveTab(tab);
    setMobileMenu(false);
  }

  if (!user) {
    return (
      <div className="sahulat-loading">
        <div className="loading-spinner" />
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  const firstName = user.name?.trim().split(" ")[0] || "Customer";
  const initials =
    user.name
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "C";

  const navigation = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "explore", label: "Explore Services", icon: Search },
    { id: "bookings", label: "My Bookings", icon: CalendarDays },
    { id: "messages", label: "Messages", icon: MessageCircle },
    { id: "profile", label: "My Profile", icon: UserRound },
  ];

  const pageTitles = {
    overview: "Dashboard",
    explore: "Explore Services",
    bookings: "My Bookings",
    messages: "Messages",
    profile: "My Profile",
  };

  return (
    <div className="sahulat-wrapper">
      {mobileMenu && (
        <button
          className="mobile-overlay"
          onClick={() => setMobileMenu(false)}
          aria-label="Close navigation"
        />
      )}

      <aside className={`sahulat-sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
        <div className="sahulat-brand">
          <div className="sahulat-brand-icon">S</div>
          <div>
            <strong>Sahulat</strong>
            <small>SERVICES MADE SIMPLE</small>
          </div>
          <button
            className="mobile-close"
            onClick={() => setMobileMenu(false)}
            aria-label="Close menu"
          >
            <X size={19} />
          </button>
        </div>

        <p className="sidebar-label">CUSTOMER MENU</p>

        <nav className="sahulat-nav">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className={activeTab === item.id ? "active" : ""}
                onClick={() => changeTab(item.id)}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-support">
          <div className="support-icon">
            <ShieldCheck size={19} />
          </div>
          <strong>Need assistance?</strong>
          <p>We're working to make getting help easier.</p>
        </div>

        <button className="sidebar-logout" onClick={logout}>
          <LogOut size={17} />
          <span>Sign out</span>
        </button>
      </aside>

      <main className="sahulat-main">
        <header className="sahulat-topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu-button"
              onClick={() => setMobileMenu(true)}
              aria-label="Open menu"
            >
              <Menu size={21} />
            </button>
            <div>
              <p className="breadcrumb">Customer Portal / {pageTitles[activeTab]}</p>
              <h1>{pageTitles[activeTab]}</h1>
            </div>
          </div>

          <div className="topbar-right">
            <div className="topbar-location">
              <MapPin size={15} />
              <span>Pakistan</span>
            </div>
            <div className="topbar-divider" />
            <div className="customer-avatar">{initials}</div>
            <div className="topbar-user-info">
              <strong>{user.name}</strong>
              <span>Customer Account</span>
            </div>
          </div>
        </header>

        {activeTab === "overview" && (
          <>
            <section className="customer-welcome">
              <div className="welcome-content">
                <span className="welcome-eyebrow">
                  <Sparkles size={14} /> YOUR SAHULAT EXPERIENCE
                </span>
                <h2>Hello, {firstName}!</h2>
                <p>
                  Welcome to Sahulat. Find trusted services, explore your
                  options and make everyday tasks easier.
                </p>
                <button
                  className="sahulat-primary-button"
                  onClick={() => changeTab("explore")}
                >
                  Explore services <ArrowUpRight size={17} />
                </button>
              </div>
              <div className="welcome-decoration">
                <div className="decoration-circle">
                  <Wrench size={66} strokeWidth={1.2} />
                </div>
                <span className="decoration-sparkle sparkle-one">✦</span>
                <span className="decoration-sparkle sparkle-two">✧</span>
              </div>
            </section>

            <section className="customer-stats">
              <div className="customer-stat-card">
                <div className="customer-stat-icon mint">
                  <CalendarDays size={21} />
                </div>
                <div>
                  <span>Total Bookings</span>
                  <h3>0</h3>
                  <small>Your booking activity</small>
                </div>
              </div>

              <div className="customer-stat-card">
                <div className="customer-stat-icon blue">
                  <Clock3 size={21} />
                </div>
                <div>
                  <span>Pending Requests</span>
                  <h3>0</h3>
                  <small>Awaiting confirmation</small>
                </div>
              </div>

              <div className="customer-stat-card">
                <div className="customer-stat-icon purple">
                  <MessageCircle size={21} />
                </div>
                <div>
                  <span>Messages</span>
                  <h3>0</h3>
                  <small>Your conversations</small>
                </div>
              </div>

              <div className="customer-stat-card">
                <div className="customer-stat-icon orange">
                  <ShieldCheck size={21} />
                </div>
                <div>
                  <span>Account Status</span>
                  <h3 className="account-active">Active</h3>
                  <small>Customer account</small>
                </div>
              </div>
            </section>

            <section className="customer-section">
              <div className="section-title-row">
                <div>
                  <h2>Popular services</h2>
                  <p>Discover services that can make your day easier.</p>
                </div>
                <button
                  className="sahulat-text-button"
                  onClick={() => changeTab("explore")}
                >
                  View all <ChevronRight size={16} />
                </button>
              </div>

              <div className="service-grid">
                {services.slice(0, 4).map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
            </section>

            <section className="customer-bottom-panel">
              <div className="bottom-panel-icon">
                <Sparkles size={23} />
              </div>
              <div>
                <h3>Everything you need, in one place.</h3>
                <p>
                  Browse available services and find the right help for your
                  everyday needs.
                </p>
              </div>
              <button onClick={() => changeTab("explore")}>
                Get started <ArrowUpRight size={16} />
              </button>
            </section>
          </>
        )}

        {activeTab === "explore" && (
          <section className="customer-section explore-section">
            <div className="section-title-row">
              <div>
                <h2>Find the right service</h2>
                <p>Explore services available on Sahulat.</p>
              </div>
              <span className="service-count">
                {filteredServices.length} services
              </span>
            </div>

            <div className="service-filters">
              <div className="service-search">
                <Search size={18} />
                <input
                  type="text"
                  placeholder="Search services..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                aria-label="Filter by category"
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {filteredServices.length > 0 ? (
              <div className="service-grid">
                {filteredServices.map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
            ) : (
              <div className="customer-empty-state">
                <Search size={30} />
                <h3>No services found</h3>
                <p>Try another search term or select a different category.</p>
                <button
                  onClick={() => {
                    setSearch("");
                    setCategory("All Services");
                  }}
                >
                  Clear filters
                </button>
              </div>
            )}
          </section>
        )}

        {activeTab === "bookings" && (
          <section className="customer-empty-state large-empty-state">
            <div className="empty-state-icon">
              <CalendarDays size={30} />
            </div>
            <h2>No bookings yet</h2>
            <p>
              Your service bookings will appear here when the booking feature
              is available.
            </p>
            <button onClick={() => changeTab("explore")}>
              Explore services <ArrowUpRight size={16} />
            </button>
          </section>
        )}

        {activeTab === "messages" && (
          <section className="customer-empty-state large-empty-state">
            <div className="empty-state-icon">
              <MessageCircle size={30} />
            </div>
            <h2>Messages are coming soon</h2>
            <p>
              You'll be able to communicate with service providers here.
              Real-time chat will be connected in a later development step.
            </p>
          </section>
        )}

        {activeTab === "profile" && (
          <section className="profile-panel">
            <div className="profile-heading">
              <div className="profile-avatar">{initials}</div>
              <div>
                <h2>{user.name}</h2>
                <p>Customer account</p>
              </div>
            </div>

            <div className="profile-details">
              <div>
                <span>Full name</span>
                <strong>{user.name || "Not provided"}</strong>
              </div>
              <div>
                <span>Email address</span>
                <strong>{user.email || "Not provided"}</strong>
              </div>
              <div>
                <span>Phone number</span>
                <strong>{user.phone || "Not provided"}</strong>
              </div>
              <div>
                <span>Account role</span>
                <strong>Customer</strong>
              </div>
            </div>

            <p className="profile-note">
              Profile editing will be added when the account management API is
              implemented.
            </p>
          </section>
        )}

        <footer className="sahulat-footer">
          <span>© 2026 Sahulat. All rights reserved.</span>
          <span>Making everyday services simpler.</span>
        </footer>
      </main>
    </div>
  );
}

function ServiceCard({ service }) {
  return (
    <article className="sahulat-service-card">
      <div className={`service-art ${service.color}`}>
        <span>{service.icon}</span>
        <small>{service.category}</small>
      </div>
      <div className="service-card-content">
        <span className="service-category">{service.category}</span>
        <h3>{service.name}</h3>
        <p>{service.description}</p>
        <div className="service-card-bottom">
          <strong>{service.price}</strong>
          <span className="service-coming-soon">Coming soon</span>
        </div>
      </div>
    </article>
  );
}
