
"use client";

import "./login.css";
import Link from "next/link";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "user",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form
      );

      const { token, user } = res.data;

      if (
        !user ||
        user.role?.toLowerCase() !== form.role.toLowerCase()
      ) {
        setError("The selected role does not match your account.");
        return;
      }

      localStorage.setItem("token", token);
      localStorage.setItem("role", user.role);
      localStorage.setItem("userId", user.id || user._id);

      if (user.role.toLowerCase() === "admin") {
        router.push("/admin/dashboard");
      } else {
        router.push("/user/dashboard");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <header className="auth-header">
        <Link href="/" className="auth-logo">
          <span className="auth-logo-icon">B</span>
          BookNest
        </Link>
        <p>
          Don't have an account? <Link href="/signup">Sign Up →</Link>
        </p>
      </header>

      <section className="auth-layout login-layout">
        <div className="auth-intro">
          <span className="auth-eyebrow">WELCOME BACK</span>
          <h1>Good to see you again!</h1>
          <p>
            Log in to continue your reading journey and access your
            library account.
          </p>

          <div className="auth-illustration login-illustration">
            <span className="decor-leaf">✳</span>
            <div className="illustration-books">
              <div className="illustration-book book-one">
                Read More
              </div>
              <div className="illustration-book book-two">
                Grow More
              </div>
              <div className="illustration-book book-three">
                BookNest
              </div>
              <div className="illustration-mug">B</div>
            </div>
            <span className="illustration-caption">
              Every chapter brings a new beginning.
            </span>
          </div>
        </div>

        <div className="auth-card">
          <h2>Login to BookNest</h2>
          <p className="auth-card-subtitle">
            Enter your details to continue.
          </p>

          <form onSubmit={handleLogin}>
            <label htmlFor="login-email">Email Address</label>
            <input
              id="login-email"
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              required
            />

            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              required
            />

            <label htmlFor="login-role">Login as</label>
            <select
              id="login-role"
              value={form.role}
              onChange={(e) =>
                setForm({ ...form, role: e.target.value })
              }
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>

            {error && <p className="auth-error">{error}</p>}

            <button className="auth-submit" disabled={loading}>
              {loading ? "Logging in..." : "Login →"}
            </button>
          </form>

          <p className="auth-switch">
            Don't have an account? <Link href="/signup">Sign Up</Link>
          </p>
        </div>
      </section>

      <footer className="auth-footer">
        <Link href="/" className="auth-logo">
          <span className="auth-logo-icon">B</span>
          BookNest
        </Link>
        <p>Read more. Discover more. Grow more.</p>
        <span>© {new Date().getFullYear()} BookNest</span>
      </footer>
    </main>
  );
}
