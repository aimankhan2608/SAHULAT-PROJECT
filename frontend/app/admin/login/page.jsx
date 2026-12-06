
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
    role: "customer",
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
        {
          email: form.email.trim().toLowerCase(),
          password: form.password,
        }
      );

      const { token, user } = res.data;

      if (!token || !user) {
        throw new Error("Invalid server response.");
      }

      if (user.role !== form.role) {
        setError("Your selected role does not match your account.");
        return;
      }

      localStorage.setItem("token", token);
      localStorage.setItem("role", user.role);
      localStorage.setItem("userId", user.id || user._id);
      localStorage.setItem("user", JSON.stringify(user));

      if (user.role === "admin") {
        router.push("/admin/dashboard");
      } else if (user.role === "provider") {
        router.push("/provider/dashboard");
      } else {
        router.push("/user/dashboard");
      }

    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <header className="auth-header">
        <Link href="/" className="auth-logo">
          <span className="auth-logo-icon">S</span>
          Sahulat
        </Link>

        <p>
          New to Sahulat? <Link href="/signup">Create Account →</Link>
        </p>
      </header>

      <section className="auth-layout login-layout">
        <div className="auth-intro">
          <span className="auth-eyebrow">WELCOME TO SAHULAT</span>

          <h1>Everyday help, just a login away.</h1>

          <p>
            Access your account, manage your services, and
            make everyday tasks easier with Sahulat.
          </p>

          <div className="auth-illustration login-illustration">
            <span className="decor-leaf">✦</span>

            <div className="illustration-books">
              <div className="illustration-book book-one">
                Home Services
              </div>

              <div className="illustration-book book-two">
                Trusted Help
              </div>

              <div className="illustration-book book-three">
                Sahulat
              </div>

              <div className="illustration-mug">S</div>
            </div>

            <span className="illustration-caption">
              Making everyday services simpler.
            </span>
          </div>
        </div>

        <div className="auth-card">
          <h2>Welcome back!</h2>

          <p className="auth-card-subtitle">
            Login to continue to your Sahulat account.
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
              <option value="customer">Customer</option>
              <option value="provider">Service Provider</option>
              <option value="admin">Administrator</option>
            </select>

            {error && <p className="auth-error">{error}</p>}

            <button
              className="auth-submit"
              type="submit"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login to Sahulat →"}
            </button>
          </form>

          <p className="auth-switch">
            Don't have an account?{" "}
            <Link href="/signup">Sign Up</Link>
          </p>
        </div>
      </section>

      <footer className="auth-footer">
        <Link href="/" className="auth-logo">
          <span className="auth-logo-icon">S</span>
          Sahulat
        </Link>

        <p>Making everyday services simpler.</p>

        <span>© {new Date().getFullYear()} Sahulat</span>
      </footer>
    </main>
  );
}
