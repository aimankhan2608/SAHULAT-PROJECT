
"use client";

import "./provider.css";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  ClipboardList,
  UserRound,
  LogOut,
  Menu,
  X,
  Plus,
  ShieldCheck,
  Clock,
  AlertCircle,
  Mail,
  Phone,
  MapPin,
  Settings,
} from "lucide-react";

export default function ProviderDashboard() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [menuOpen, setMenuOpen] = useState(false);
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

      if (parsedUser.role === "customer") {
        router.replace("/user/dashboard");
        return;
      }

      if (parsedUser.role === "admin") {
        router.replace("/admin/dashboard");
        return;
      }

      if (parsedUser.role !== "provider") {
        router.replace("/login");
        return;
      }

      setUser(parsedUser);
    } catch (error) {
      console.error("Provider authentication error:", error);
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

  const status = user?.providerStatus || "pending";

  const statusInfo = {
    pending: {
      label: "Pending Verification",
      description:
        "Your account is waiting for admin verification. You will be able to publish services after approval.",
      icon: Clock,
      className: "status-pending",
    },
    verified: {
      label: "Verified Provider",
      description:
        "Your provider account is verified. You can start preparing your services for publication.",
      icon: ShieldCheck,
      className: "status-verified",
    },
    rejected: {
      label: "Verification Rejected",
      description:
        "Your provider verification was rejected. Please contact Sahulat support for further information.",
      icon: AlertCircle,
      className: "status-rejected",
    },
  };

  const currentStatus = statusInfo[status] || statusInfo.pending;
  const StatusIcon = currentStatus.icon;

  const navigation = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "services", label: "My Services", icon: BriefcaseBusiness },
    { id: "bookings", label: "Booking Requests", icon: ClipboardList },
    { id: "profile", label: "My Profile", icon: UserRound },
  ];

  if (loading || !user) {
    return (
      <div className="provider-loading">
        <div className="provider-loader"></div>
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="provider-dashboard">
      <aside className={`provider-sidebar ${menuOpen ? "open" : ""}`}>
        <div className="provider-brand">
          <div className="provider-brand-icon">S</div>
          <div>
            <h2>Sahulat</h2>
            <span>Provider Portal</span>
          </div>
          <button
            className="provider-close-menu"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="provider-sidebar-label">MENU</div>

        <nav className="provider-nav">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className={`provider-nav-item ${
                  activeTab === item.id ? "active" : ""
                }`}
                onClick={() => {
                  setActiveTab(item.id);
                  setMenuOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="provider-sidebar-bottom">
          <div className="provider-help-card">
            <Settings size={20} />
            <h4>Need assistance?</h4>
            <p>Contact the Sahulat support team for help with your account.</p>
          </div>

          <button className="provider-logout" onClick={logout}>
            <LogOut size={19} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {menuOpen && (
        <div
          className="provider-overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <main className="provider-main">
        <header className="provider-header">
          <div className="provider-header-left">
            <button
              className="provider-menu-button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>

            <div>
              <span className="provider-header-eyebrow">
                PROVIDER WORKSPACE
              </span>
              <h1>
                {activeTab === "overview" && "Dashboard Overview"}
                {activeTab === "services" && "My Services"}
                {activeTab === "bookings" && "Booking Requests"}
                {activeTab === "profile" && "My Profile"}
              </h1>
            </div>
          </div>

          <div className="provider-header-user">
            <div className="provider-avatar">
              {user.name?.charAt(0)?.toUpperCase() || "P"}
            </div>
            <div>
              <strong>{user.name}</strong>
              <span>Service Provider</span>
            </div>
          </div>
        </header>

        <div className="provider-content">
          {activeTab === "overview" && (
            <>
              <section className="provider-welcome">
                <div>
                  <span className="provider-welcome-tag">
                    WELCOME TO SAHULAT
                  </span>
                  <h2>Hello, {user.name?.split(" ")[0]}!</h2>
                  <p>
                    Manage your provider account and get ready to offer your
                    services to customers.
                  </p>
                </div>
                <div className="provider-welcome-art">
                  <BriefcaseBusiness size={65} strokeWidth={1.3} />
                </div>
              </section>

              <section className="provider-status-card">
                <div className="provider-status-top">
                  <div className="provider-status-icon">
                    <StatusIcon size={23} />
                  </div>
                  <span className={`provider-status-badge ${currentStatus.className}`}>
                    {currentStatus.label}
                  </span>
                </div>

                <h3>Account Verification</h3>
                <p>{currentStatus.description}</p>
              </section>

              <section className="provider-section-heading">
                <div>
                  <h2>Account Summary</h2>
                  <p>Your provider account at a glance.</p>
                </div>
              </section>

              <section className="provider-stats-grid">
                <div className="provider-stat-card">
                  <div className="provider-stat-icon teal">
                    <BriefcaseBusiness size={21} />
                  </div>
                  <span>Total Services</span>
                  <strong>0</strong>
                  <small>No services added yet</small>
                </div>

                <div className="provider-stat-card">
                  <div className="provider-stat-icon purple">
                    <ClipboardList size={21} />
                  </div>
                  <span>Total Bookings</span>
                  <strong>0</strong>
                  <small>Booking activity will appear here</small>
                </div>

                <div className="provider-stat-card">
                  <div className="provider-stat-icon orange">
                    <Clock size={21} />
                  </div>
                  <span>Pending Requests</span>
                  <strong>0</strong>
                  <small>No pending requests</small>
                </div>
              </section>

              <section className="provider-section-heading provider-services-heading">
                <div>
                  <h2>Quick Actions</h2>
                  <p>Manage your provider workspace.</p>
                </div>
              </section>

              <section className="provider-quick-actions">
                <button
                  className="provider-action-card"
                  onClick={() => setActiveTab("services")}
                >
                  <div className="provider-action-icon">
                    <BriefcaseBusiness size={22} />
                  </div>
                  <div>
                    <h3>Manage Services</h3>
                    <p>View your service listings.</p>
                  </div>
                </button>

                <button
                  className="provider-action-card"
                  onClick={() => setActiveTab("bookings")}
                >
                  <div className="provider-action-icon purple">
                    <ClipboardList size={22} />
                  </div>
                  <div>
                    <h3>View Bookings</h3>
                    <p>Check your customer requests.</p>
                  </div>
                </button>
              </section>
            </>
          )}

          {activeTab === "services" && (
            <section className="provider-page-card">
              <div className="provider-page-card-heading">
                <div>
                  <h2>My Services</h2>
                  <p>Manage the services you offer on Sahulat.</p>
                </div>
                <button
                  className="provider-primary-button"
                  disabled={status !== "verified"}
                  title={
                    status !== "verified"
                      ? "Verification is required before publishing services"
                      : "Service publishing will be available soon"
                  }
                >
                  <Plus size={18} />
                  Add Service
                </button>
              </div>

              {status !== "verified" ? (
                <div className="provider-empty-state">
                  <ShieldCheck size={42} />
                  <h3>Verification Required</h3>
                  <p>
                    Your account must be verified by the admin before you can
                    publish services.
                  </p>
                </div>
              ) : (
                <div className="provider-empty-state">
                  <BriefcaseBusiness size={42} />
                  <h3>No Services Yet</h3>
                  <p>
                    Service publishing will be available here in a future
                    update.
                  </p>
                </div>
              )}
            </section>
          )}

          {activeTab === "bookings" && (
            <section className="provider-page-card">
              <div className="provider-page-card-heading">
                <div>
                  <h2>Booking Requests</h2>
                  <p>View and manage requests from customers.</p>
                </div>
              </div>

              <div className="provider-empty-state">
                <ClipboardList size={42} />
                <h3>No Booking Requests</h3>
                <p>
                  Customer booking requests will appear here once the booking
                  system is connected.
                </p>
              </div>
            </section>
          )}

          {activeTab === "profile" && (
            <section className="provider-page-card">
              <div className="provider-page-card-heading">
                <div>
                  <h2>Profile Information</h2>
                  <p>Your registered provider account details.</p>
                </div>
              </div>

              <div className="provider-profile">
                <div className="provider-profile-avatar">
                  {user.name?.charAt(0)?.toUpperCase() || "P"}
                </div>

                <div className="provider-profile-details">
                  <h3>{user.name}</h3>
                  <span className={`provider-status-badge ${currentStatus.className}`}>
                    {currentStatus.label}
                  </span>
                </div>
              </div>

              <div className="provider-profile-info">
                <div>
                  <Mail size={19} />
                  <span>
                    <small>Email Address</small>
                    <strong>{user.email || "Not provided"}</strong>
                  </span>
                </div>

                <div>
                  <Phone size={19} />
                  <span>
                    <small>Phone Number</small>
                    <strong>{user.phone || "Not provided"}</strong>
                  </span>
                </div>

                <div>
                  <MapPin size={19} />
                  <span>
                    <small>Address</small>
                    <strong>{user.address || "Not provided"}</strong>
                  </span>
                </div>

                <div>
                  <ShieldCheck size={19} />
                  <span>
                    <small>Account Type</small>
                    <strong>Service Provider</strong>
                  </span>
                </div>
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
