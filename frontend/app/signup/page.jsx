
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
    password: "",
    confirmPassword: "",
    role: "user",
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

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/signup",
        {
          name: form.name,
          email: form.email,
          password: form.password,
          role: form.role,
        }
      );

      setSuccess(res.data.message || "Account created successfully!");

      setTimeout(() => {
        router.push("/login");
      }, 1000);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Signup failed. Check your details and try again."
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
          Already have an account? <Link href="/login">Login →</Link>
        </p>
      </header>

      <section className="auth-layout signup-layout">
        <div className="auth-card">
          <h2>Create Your Account</h2>
          <p className="auth-card-subtitle">
            Join BookNest and begin your reading journey.
          </p>

          <form onSubmit={handleSignup}>
            <label htmlFor="signup-name">Full Name</label>
            <input
              id="signup-name"
              name="name"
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

            <label htmlFor="signup-password">Password</label>
            <input
              id="signup-password"
              name="password"
              type="password"
              placeholder="Create a password"
              value={form.password}
              onChange={updateField}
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

            <label htmlFor="signup-role">Account Type</label>
            <select
              id="signup-role"
              name="role"
              value={form.role}
              onChange={updateField}
            >
              <option value="user">User</option>
            </select>

            {error && <p className="auth-error">{error}</p>}
            {success && <p className="auth-success">{success}</p>}

            <button className="auth-submit" disabled={loading}>
              {loading ? "Creating account..." : "Create Account →"}
            </button>
          </form>

          <p className="auth-switch">
            Already registered? <Link href="/login">Login</Link>
          </p>
        </div>

        <div className="auth-intro signup-intro">
          <span className="auth-eyebrow">YOUR NEXT CHAPTER</span>
          <h1>Better readers. Bigger dreams.</h1>
          <p>
            Discover new ideas, explore your interests, and make every
            reading moment count.
          </p>

          <div className="auth-illustration signup-illustration">
            <div className="plant-pot">
              <span>♣</span>
              <span>♣</span>
              <span>♣</span>
              <div className="pot">B</div>
            </div>
            <div className="illustration-books">
              <div className="illustration-book book-one">KNOWLEDGE</div>
              <div className="illustration-book book-two">NEW WORLDS</div>
              <div className="illustration-book book-three">BOOKNEST</div>
            </div>
            <span className="illustration-caption">
              A little reading changes everything.
            </span>
          </div>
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
