
"use client";

import "./signup.css";
import Link from "next/link";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function Signup() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "customer",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function updateField(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSignup(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/signup",
        {
          name: form.name.trim(),
          email: form.email.trim().toLowerCase(),
          phone: form.phone.trim(),
          password: form.password,
          role: form.role,
        }
      );

      if (form.role === "provider") {
        setSuccess(
          "Provider account created! Your application is pending admin verification. Please login."
        );
      } else {
        setSuccess(
          res.data.message || "Customer account created successfully!"
        );
      }

      setTimeout(() => {
        router.push("/login");
      }, 1800);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Signup failed. Please check your details."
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
          Already have an account? <Link href="/login">Login →</Link>
        </p>
      </header>

      <section className="auth-layout signup-layout">
        <div className="auth-card">
          <h2>Create Your Account</h2>

          <p className="auth-card-subtitle">
            Join Sahulat and make everyday services easier.
          </p>

          <form onSubmit={handleSignup}>
            <label htmlFor="signup-name">Full Name</label>
            <input
              id="signup-name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              value={form.name}
              onChange={updateField}
              required
            />

            <label htmlFor="signup-email">Email Address</label>
            <input
              id="signup-email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={updateField}
              required
            />

            <label htmlFor="signup-phone">Phone Number</label>
            <input
              id="signup-phone"
              name="phone"
              type="tel"
              placeholder="Enter your phone number"
              value={form.phone}
              onChange={updateField}
            />

            <label htmlFor="signup-password">Password</label>
            <input
              id="signup-password"
              name="password"
              type="password"
              placeholder="Create a password (minimum 8 characters)"
              value={form.password}
              onChange={updateField}
              minLength={8}
              required
            />

            <label htmlFor="signup-confirm">Confirm Password</label>
            <input
              id="signup-confirm"
              name="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              value={form.confirmPassword}
              onChange={updateField}
              required
            />

            <label htmlFor="signup-role">I want to join as</label>
            <select
              id="signup-role"
              name="role"
              value={form.role}
              onChange={updateField}
            >
              <option value="customer">Customer</option>
              <option value="provider">Service Provider</option>
            </select>

            {form.role === "provider" && (
              <p className="auth-card-subtitle">
                Provider accounts require administrator verification
                before services can be offered.
              </p>
            )}

            {error && <p className="auth-error">{error}</p>}
            {success && <p className="auth-success">{success}</p>}

            <button
              className="auth-submit"
              type="submit"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create Account →"}
            </button>
          </form>

          <p className="auth-switch">
            Already registered? <Link href="/login">Login</Link>
          </p>
        </div>

        <div className="auth-intro signup-intro">
          <span className="auth-eyebrow">WELCOME TO SAHULAT</span>

          <h1>Everyday help. Made simple.</h1>

          <p>
            Find trusted services, connect with professionals,
            and make your everyday tasks easier.
          </p>

          <div className="auth-illustration signup-illustration">
            <div className="plant-pot">
              <span>✦</span>
              <span>✦</span>
              <span>✦</span>
              <div className="pot">S</div>
            </div>

            <div className="illustration-books">
              <div className="illustration-book book-one">
                HOME SERVICES
              </div>
              <div className="illustration-book book-two">
                TRUSTED HELP
              </div>
              <div className="illustration-book book-three">
                SAHULAT
              </div>
            </div>

            <span className="illustration-caption">
              A simpler way to get things done.
            </span>
          </div>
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
