
"use client";

import "./user.css";
import { useEffect, useMemo, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api";

export default function UserDashboard() {
  const [books, setBooks] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [userId, setUserId] = useState("");
  const [userName, setUserName] = useState("Reader");
  const [activeTab, setActiveTab] = useState("overview");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionId, setActionId] = useState("");

  useEffect(() => {
    const storedId = localStorage.getItem("userId");
    const storedName = localStorage.getItem("userName");

    if (storedId) {
      setUserId(storedId);
      setUserName(storedName || "Reader");
    } else {
      setError("User session not found. Please log in again.");
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!userId) return;

    loadDashboard();
  }, [userId]);

  async function loadDashboard() {
    setLoading(true);
    setError("");

    try {
      const [booksResponse, transactionsResponse] = await Promise.all([
        axios.get(`${API_URL}/books`),
        axios.get(`${API_URL}/transactions/user/${userId}`),
      ]);

      setBooks(
        Array.isArray(booksResponse.data) ? booksResponse.data : []
      );

      setTransactions(
        Array.isArray(transactionsResponse.data)
          ? transactionsResponse.data
          : []
      );
    } catch (err) {
      console.error("Dashboard loading error:", err);
      setError(
        "Unable to load your library data. Please check your backend connection."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleIssue(bookId) {
    if (!userId || actionId) return;

    setActionId(bookId);
    setError("");

    try {
      await axios.post(`${API_URL}/transactions/issue`, {
        userId,
        bookId,
      });

      await loadDashboard();
      setActiveTab("transactions");
    } catch (err) {
      console.error("Book issue error:", err);
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Unable to issue this book. Please try again."
      );
    } finally {
      setActionId("");
    }
  }

  async function handleReturn(issueId) {
    if (actionId) return;

    const confirmed = window.confirm(
      "Are you sure you want to return this book?"
    );

    if (!confirmed) return;

    setActionId(issueId);
    setError("");

    try {
      await axios.post(`${API_URL}/transactions/return`, {
        issueId,
      });

      await loadDashboard();
    } catch (err) {
      console.error("Book return error:", err);
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Unable to return this book. Please try again."
      );
    } finally {
      setActionId("");
    }
  }

  const categories = useMemo(
    () => [
      "All",
      ...new Set(
        books.map((book) => book.category).filter(Boolean)
      ),
    ],
    [books]
  );

  const filteredBooks = useMemo(() => {
    const query = search.trim().toLowerCase();

    return books.filter((book) => {
      const matchesSearch = [
        book.title,
        book.author,
        book.category,
      ]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(query));

      const matchesCategory =
        category === "All" || book.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [books, search, category]);

  const activeTransactions = transactions.filter(
    (item) => !item.returned
  );

  const returnedTransactions = transactions.filter(
    (item) => item.returned
  );

  const availableBooks = books.filter(
    (book) => Number(book.availableQuantity) > 0
  ).length;

  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="user-wrapper">
      <aside className="user-sidebar">
        <a
          href="/user/dashboard"
          className="user-brand"
          onClick={(event) => {
            event.preventDefault();
            setActiveTab("overview");
          }}
        >
          <span className="brand-icon">B</span>
          <span>
            <strong>BookNest</strong>
            <small>LIBRARY PORTAL</small>
          </span>
        </a>

        <div className="sidebar-label">MENU</div>

        <nav className="user-menu">
          <button
            className={activeTab === "overview" ? "active" : ""}
            onClick={() => setActiveTab("overview")}
          >
            <span>▦</span> Overview
          </button>

          <button
            className={activeTab === "books" ? "active" : ""}
            onClick={() => setActiveTab("books")}
          >
            <span>▤</span> Browse Books
          </button>

          <button
            className={activeTab === "transactions" ? "active" : ""}
            onClick={() => setActiveTab("transactions")}
          >
            <span>↔</span> My Transactions
            {activeTransactions.length > 0 && (
              <span className="menu-count">
                {activeTransactions.length}
              </span>
            )}
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help-icon">i</div>
          <div>
            <strong>Need help?</strong>
            <p>Contact your library administrator.</p>
          </div>
        </div>

        <button
          className="logout-button"
          onClick={() => {
            window.location.href = "/login";
          }}
        >
          <span>↪</span> Back to Login
        </button>
      </aside>

      <main className="user-main">
        <header className="user-topbar">
          <div>
            <div className="breadcrumb">Library / Member Portal</div>
            <h1>
              {activeTab === "overview"
                ? "Dashboard"
                : activeTab === "books"
                ? "Explore Books"
                : "My Transactions"}
            </h1>
          </div>

          <div className="topbar-user">
            <div className="topbar-date">{currentDate}</div>
            <div className="avatar">
              {userName.charAt(0).toUpperCase()}
            </div>
            <div className="topbar-user-info">
              <strong>{userName}</strong>
              <span>Library Member</span>
            </div>
          </div>
        </header>

        {error && (
          <div className="user-alert" role="alert">
            <span>{error}</span>
            <button onClick={() => setError("")}>×</button>
          </div>
        )}

        {loading ? (
          <div className="user-loading">
            <div className="loading-spinner" />
            <p>Loading your library...</p>
          </div>
        ) : (
          <>
            {activeTab === "overview" && (
              <>
                <section className="welcome-banner">
                  <div className="welcome-copy">
                    <span className="welcome-tag">
                      YOUR PERSONAL LIBRARY
                    </span>
                    <h2>
                      Welcome back, {userName}!
                    </h2>
                    <p>
                      Your next great read is waiting for you.
                      Explore the collection and keep learning.
                    </p>
                    <button
                      className="primary-button"
                      onClick={() => setActiveTab("books")}
                    >
                      Explore Books <span>→</span>
                    </button>
                  </div>

                  <div className="welcome-art" aria-hidden="true">
                    <div className="art-circle" />
                    <div className="art-book art-book-one" />
                    <div className="art-book art-book-two" />
                    <div className="art-book art-book-three" />
                    <div className="art-pages" />
                  </div>
                </section>

                <div className="section-heading">
                  <div>
                    <h2>Your Library at a Glance</h2>
                    <p>Here's what's happening with your reading.</p>
                  </div>
                </div>

                <section className="stats-grid">
                  <article className="stat-card">
                    <div className="stat-icon teal">▤</div>
                    <div>
                      <p>Available Titles</p>
                      <h3>{books.length}</h3>
                      <span>Books in the catalog</span>
                    </div>
                  </article>

                  <article className="stat-card">
                    <div className="stat-icon blue">↗</div>
                    <div>
                      <p>Currently Borrowed</p>
                      <h3>{activeTransactions.length}</h3>
                      <span>Awaiting return</span>
                    </div>
                  </article>

                  <article className="stat-card">
                    <div className="stat-icon orange">◷</div>
                    <div>
                      <p>Returned Books</p>
                      <h3>{returnedTransactions.length}</h3>
                      <span>Completed transactions</span>
                    </div>
                  </article>

                  <article className="stat-card">
                    <div className="stat-icon purple">✓</div>
                    <div>
                      <p>In Stock</p>
                      <h3>{availableBooks}</h3>
                      <span>Titles with available copies</span>
                    </div>
                  </article>
                </section>

                <section className="content-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Recently Added Books</h2>
                      <p>Discover something new to read.</p>
                    </div>
                    <button
                      className="text-button"
                      onClick={() => setActiveTab("books")}
                    >
                      View all books →
                    </button>
                  </div>

                  {books.length === 0 ? (
                    <div className="empty-state">
                      <span>▤</span>
                      <h3>No books yet</h3>
                      <p>Books added by your administrator will appear here.</p>
                    </div>
                  ) : (
                    <div className="book-grid">
                      {books.slice(-4).reverse().map((book) => (
                        <BookCard
                          key={book._id}
                          book={book}
                          onIssue={handleIssue}
                          actionId={actionId}
                        />
                      ))}
                    </div>
                  )}
                </section>
              </>
            )}

            {activeTab === "books" && (
              <section className="content-panel catalog-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Explore the Collection</h2>
                    <p>
                      Find your next read from our book catalog.
                    </p>
                  </div>
                  <span className="results-count">
                    {filteredBooks.length} titles
                  </span>
                </div>

                <div className="catalog-controls">
                  <div className="search-box">
                    <span>⌕</span>
                    <input
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder="Search by title, author, category..."
                    />
                  </div>

                  <select
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                    aria-label="Filter books by category"
                  >
                    {categories.map((item) => (
                      <option key={item} value={item}>
                        {item === "All" ? "All Categories" : item}
                      </option>
                    ))}
                  </select>
                </div>

                {filteredBooks.length === 0 ? (
                  <div className="empty-state">
                    <span>⌕</span>
                    <h3>No matching books</h3>
                    <p>Try another search or choose a different category.</p>
                  </div>
                ) : (
                  <div className="book-grid">
                    {filteredBooks.map((book) => (
                      <BookCard
                        key={book._id}
                        book={book}
                        onIssue={handleIssue}
                        actionId={actionId}
                      />
                    ))}
                  </div>
                )}
              </section>
            )}

            {activeTab === "transactions" && (
              <section className="content-panel">
                <div className="panel-heading">
                  <div>
                    <h2>My Borrowing History</h2>
                    <p>Track the books you've borrowed and returned.</p>
                  </div>
                  <span className="results-count">
                    {transactions.length} records
                  </span>
                </div>

                {transactions.length === 0 ? (
                  <div className="empty-state">
                    <span>↔</span>
                    <h3>No transactions yet</h3>
                    <p>Browse the catalog to find your first book.</p>
                    <button
                      className="primary-button"
                      onClick={() => setActiveTab("books")}
                    >
                      Browse Books →
                    </button>
                  </div>
                ) : (
                  <div className="transaction-list">
                    {transactions.map((item) => {
                      const book =
                        item.book && typeof item.book === "object"
                          ? item.book
                          : null;

                      return (
                        <article
                          className="transaction-card"
                          key={item._id}
                        >
                          <div className="transaction-book-icon">
                            ▤
                          </div>

                          <div className="transaction-details">
                            <h3>
                              {book?.title || "Book information unavailable"}
                            </h3>
                            <p>
                              {book?.author || "Unknown author"}
                            </p>
                            <span>
                              Transaction ID: {item._id.slice(-8)}
                            </span>
                          </div>

                          <span
                            className={`status-pill ${
                              item.returned ? "returned" : "issued"
                            }`}
>
  {item.status === "pending"
  ? "Requested"
  : item.status === "rejected"
  ? "Rejected"
  : item.returned
  ? "Returned"
  : "Issued"}
                            </span>

                          {!item.returned && item.status === "approved" && (
                            <button
                              className="return-button"
                              onClick={() => handleReturn(item._id)}
                              disabled={actionId === item._id}
                            >
                              {actionId === item._id
                                ? "Returning..."
                                : "Return Book"}
                            </button>
                          )}

                          
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>
            )}

            <footer className="user-footer">
              <span>BookNest Library Portal</span>
              <span>Happy reading!</span>
            </footer>
          </>
        )}
      </main>
    </div>
  );
}

function BookCard({ book, onIssue, actionId }) {
  const available = Number(book.availableQuantity) || 0;
  const busy = actionId === book._id;

  return (
    <article className="book-card">
      <div className="book-cover">
        {book.coverImage ? (
          <img src={book.coverImage} alt={book.title} />
        ) : (
          <div className="book-placeholder">
            <span>BOOKNEST</span>
            <strong>{book.title?.charAt(0)?.toUpperCase() || "B"}</strong>
            <small>YOUR NEXT READ</small>
          </div>
        )}

        <span
          className={`availability-badge ${
            available > 0 ? "in-stock" : "out-stock"
          }`}
        >
          {available > 0 ? "Available" : "Out of stock"}
        </span>
      </div>

      <div className="book-info">
        <span className="book-category">
          {book.category || "General"}
        </span>
        <h3>{book.title}</h3>
        <p className="book-author">
          By {book.author || "Unknown author"}
        </p>

        <div className="book-card-bottom">
          <span className="book-quantity">
            {available} {available === 1 ? "copy" : "copies"}
          </span>
          <button
            className="issue-button"
            onClick={() => onIssue(book._id)}
            disabled={available <= 0 || Boolean(actionId)}
          >
            {busy
              ? "Processing..."
              : available <= 0
              ? "Unavailable"
              : "Issue Book"}
          </button>
        </div>
      </div>
    </article>
  );
}
