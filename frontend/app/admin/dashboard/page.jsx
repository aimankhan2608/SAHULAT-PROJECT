
"use client";

import "./admin.css";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  UserRoundCheck,
  BriefcaseBusiness,
  ClipboardList,
  Tags,
  LogOut,
  Menu,
  X,
  ShieldCheck,
  Clock,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Search,
  RefreshCw,
  Settings,
  Mail,
  Phone,
  CalendarDays,
} from "lucide-react";

export default function AdminDashboard() {
  const router = useRouter();

  const [admin, setAdmin] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const token = localStorage.getItem("token");
      const savedUser = localStorage.getItem("user");

      if (!token || !savedUser) {
        router.replace("/login");
        return;
      }

      const parsedUser = JSON.parse(savedUser);

      if (parsedUser.role !== "admin") {
        if (parsedUser.role === "provider") {
          router.replace("/provider/dashboard");
        } else if (parsedUser.role === "customer") {
          router.replace("/user/dashboard");
        } else {
          router.replace("/login");
        }
        return;
      }

      setAdmin(parsedUser);
    } catch (error) {
      console.error("Admin authentication error:", error);
      router.replace("/login");
    } finally {
      setLoading(false);
    }
  }, [router]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("userId");
    localStorage.removeItem("user");
    router.replace("/login");
  };

  const navigation = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "providers", label: "Providers", icon: BriefcaseBusiness },
    { id: "customers", label: "Customers", icon: Users },
    { id: "services", label: "Services", icon: Tags },
    { id: "bookings", label: "Bookings", icon: ClipboardList },
    { id: "categories", label: "Categories", icon: Settings },
  ];

  const pageTitles = {
    overview: "Dashboard Overview",
    providers: "Provider Management",
    customers: "Customer Management",
    services: "Service Management",
    bookings: "Booking Management",
    categories: "Service Categories",
  };

  if (loading || !admin) {
    return (
      <div className="admin-loading-screen">
        <div className="admin-spinner" />
        <p>Loading Sahulat Admin...</p>
      </div>
    );
  }

  const firstName = admin.name?.split(" ")[0] || "Admin";

  return (
    <div className="admin-wrapper">
      <aside className={`admin-sidebar ${menuOpen ? "open" : ""}`}>
        <div className="admin-brand">
          <div className="admin-brand-icon">S</div>
          <div>
            <h2>Sahulat</h2>
            <span>ADMIN PORTAL</span>
          </div>

          <button
            className="admin-close-menu"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <p className="admin-menu-label">WORKSPACE</p>

        <nav className="admin-menu">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className={activeTab === item.id ? "active" : ""}
                onClick={() => {
                  setActiveTab(item.id);
                  setSearch("");
                  setMenuOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="admin-sidebar-bottom">
          <div className="admin-sidebar-profile">
            <div className="admin-profile-avatar">
              {firstName.charAt(0).toUpperCase()}
            </div>
            <div className="admin-profile-info">
              <strong>{admin.name || "Administrator"}</strong>
              <span>Platform Administrator</span>
            </div>
          </div>

          <button className="admin-logout-button" onClick={logout}>
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {menuOpen && (
        <div
          className="admin-overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <main className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              className="admin-menu-toggle"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={21} />
            </button>

            <div>
              <p className="admin-breadcrumb">Sahulat / Administration</p>
              <h1>{pageTitles[activeTab]}</h1>
            </div>
          </div>

          <div className="admin-top-actions">
            <span className="admin-status">
              <span className="admin-status-dot" />
              Admin Panel
            </span>
          </div>
        </header>

        <div className="admin-content">
          {activeTab === "overview" && (
            <>
              <section className="admin-welcome">
                <div>
                  <span className="admin-eyebrow">
                    SAHULAT ADMINISTRATION
                  </span>
                  <h2>Welcome back, {firstName}!</h2>
                  <p>
                    Manage providers, customers, services and bookings from
                    your central administration workspace.
                  </p>

                  <button
                    className="admin-primary-button"
                    onClick={() => setActiveTab("providers")}
                  >
                    Review providers
                  </button>
                </div>

                <div className="admin-welcome-art">
                  <ShieldCheck size={75} strokeWidth={1.2} />
                </div>
              </section>

              <div className="admin-section-heading">
                <div>
                  <h2>Platform Overview</h2>
                  <p>Platform statistics will appear here when connected.</p>
                </div>
              </div>

              <section className="admin-cards">
                <StatCard
                  icon={<Users size={22} />}
                  title="Total Customers"
                  value="—"
                  description="Awaiting customer API"
                  color="blue"
                />

                <StatCard
                  icon={<BriefcaseBusiness size={22} />}
                  title="Total Providers"
                  value="—"
                  description="Awaiting provider API"
                  color="green"
                />

                <StatCard
                  icon={<Clock size={22} />}
                  title="Pending Verification"
                  value="—"
                  description="Awaiting verification API"
                  color="orange"
                />

                <StatCard
                  icon={<ClipboardList size={22} />}
                  title="Total Bookings"
                  value="—"
                  description="Awaiting booking API"
                  color="purple"
                />
              </section>

              <div className="admin-section-heading">
                <div>
                  <h2>Administration Shortcuts</h2>
                  <p>Quick access to important platform sections.</p>
                </div>
              </div>

              <section className="admin-quick-grid">
                <QuickAction
                  icon={<BriefcaseBusiness size={23} />}
                  title="Review Providers"
                  description="Check provider verification requests."
                  onClick={() => setActiveTab("providers")}
                />

                <QuickAction
                  icon={<Users size={23} />}
                  title="Manage Customers"
                  description="View registered customer accounts."
                  onClick={() => setActiveTab("customers")}
                />

                <QuickAction
                  icon={<Tags size={23} />}
                  title="Manage Services"
                  description="Review services listed on Sahulat."
                  onClick={() => setActiveTab("services")}
                />

                <QuickAction
                  icon={<ClipboardList size={23} />}
                  title="Monitor Bookings"
                  description="Track customer booking activity."
                  onClick={() => setActiveTab("bookings")}
                />
              </section>

              <section className="admin-panel admin-notice-panel">
                <div className="admin-notice-icon">
                  <AlertCircle size={22} />
                </div>
                <div>
                  <h3>Backend integration pending</h3>
                  <p>
                    This dashboard interface is ready for the next
                    development stage. We still need to connect the admin
                    APIs before live statistics and management actions can
                    work.
                  </p>
                </div>
              </section>
            </>
          )}

          {activeTab === "providers" && (
            <ManagementPanel
              icon={<BriefcaseBusiness size={25} />}
              title="Provider Management"
              description="Review provider registrations and verification status."
              search={search}
              setSearch={setSearch}
              searchPlaceholder="Search providers by name or email..."
              emptyTitle="Provider data not connected"
              emptyDescription="Once the admin provider API is ready, registered providers and their verification requests will appear here."
            />
          )}

          {activeTab === "customers" && (
            <ManagementPanel
              icon={<Users size={25} />}
              title="Customer Management"
              description="View and manage registered customer accounts."
              search={search}
              setSearch={setSearch}
              searchPlaceholder="Search customers by name or email..."
              emptyTitle="Customer data not connected"
              emptyDescription="Customer accounts will appear here after connecting the admin users API."
            />
          )}

          {activeTab === "services" && (
            <ManagementPanel
              icon={<Tags size={25} />}
              title="Service Management"
              description="Review services published by verified providers."
              search={search}
              setSearch={setSearch}
              searchPlaceholder="Search services..."
              emptyTitle="Service data not connected"
              emptyDescription="Provider service listings will appear here once the service management API is implemented."
            />
          )}

          {activeTab === "bookings" && (
            <ManagementPanel
              icon={<ClipboardList size={25} />}
              title="Booking Management"
              description="Monitor customer bookings and service requests."
              search={search}
              setSearch={setSearch}
              searchPlaceholder="Search bookings..."
              emptyTitle="Booking data not connected"
              emptyDescription="Customer bookings will appear here after we implement the booking system and admin API."
            />
          )}

          {activeTab === "categories" && (
            <ManagementPanel
              icon={<Tags size={25} />}
              title="Service Categories"
              description="Organize the types of services available on Sahulat."
              search={search}
              setSearch={setSearch}
              searchPlaceholder="Search categories..."
              emptyTitle="Category management not connected"
              emptyDescription="We will build category creation, editing and deletion after the category backend API is ready."
            />
          )}
        </div>

        <footer className="admin-footer">
          <span>Sahulat · Administration Portal</span>
          <span>Connecting people with trusted services.</span>
        </footer>
      </main>
    </div>
  );
}

function StatCard({ icon, title, value, description, color }) {
  return (
    <article className="admin-stat-card">
      <div className={`admin-stat-icon ${color}`}>{icon}</div>
      <div className="admin-stat-details">
        <span>{title}</span>
        <h3>{value}</h3>
        <small>{description}</small>
      </div>
    </article>
  );
}

function QuickAction({ icon, title, description, onClick }) {
  return (
    <button className="admin-quick-card" onClick={onClick}>
      <div className="admin-quick-icon">{icon}</div>
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </button>
  );
}

function ManagementPanel({
  icon,
  title,
  description,
  search,
  setSearch,
  searchPlaceholder,
  emptyTitle,
  emptyDescription,
}) {
  return (
    <section className="admin-panel admin-full-panel">
      <div className="admin-panel-heading">
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <span className="admin-table-badge">API pending</span>
      </div>

      <div className="admin-search">
        <Search size={18} />
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder={searchPlaceholder}
        />
      </div>

      <div className="admin-empty-state">
        <div className="admin-empty-icon">{icon}</div>
        <h3>{emptyTitle}</h3>
        <p>{emptyDescription}</p>
      </div>
    </section>
  );
}
