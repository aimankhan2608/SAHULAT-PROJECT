"use client";

import "./admin.css";
import { useEffect, useMemo, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [books, setBooks] = useState([]);
  const [members, setMembers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState([]);

const [showAddBook, setShowAddBook] = useState(false);
const [savingBook, setSavingBook] = useState(false);
const [bookMessage, setBookMessage] = useState({
  type: "",
  text: "",
});

const [bookForm, setBookForm] = useState({
  title: "",
  author: "",
  category: "",
  isbn: "",
  quantity: "1",
  coverImage: "",
  pdf: "",
});
const [pendingRequests, setPendingRequests] = useState([]);
const [requestMessage, setRequestMessage] = useState("");
const [processingRequest, setProcessingRequest] = useState("");


  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {
    setLoading(true);
    setErrors([]);

    // const requests = await Promise.allSettled([
    //   axios.get(`${API_URL}/books`),
    //   axios.get(`${API_URL}/members`),
    //   axios.get(`${API_URL}/transactions`),
    // ]);
const requests = await Promise.allSettled([
  axios.get(`${API_URL}/books`),
  axios.get(`${API_URL}/members`),
  axios.get(`${API_URL}/transactions`),
  axios.get(`${API_URL}/transactions/requests`),
]);
    // const [bookResult, memberResult, transactionResult] = requests;
    // const failed = [];


    const [
  bookResult,
  memberResult,
  transactionResult,
  pendingResult,
] = requests;

const failed = [];

    if (bookResult.status === "fulfilled") {
      setBooks(
        Array.isArray(bookResult.value.data)
          ? bookResult.value.data
          : []
      );
    } else {
      failed.push("Books");
    }

    if (memberResult.status === "fulfilled") {
      setMembers(
        Array.isArray(memberResult.value.data)
          ? memberResult.value.data
          : []
      );
    } else {
      failed.push("Members");
    }

    if (transactionResult.status === "fulfilled") {
      setTransactions(
        Array.isArray(transactionResult.value.data)
          ? transactionResult.value.data
          : []
      );
    } else {
      failed.push("Transactions");
    }

    if (pendingResult.status === "fulfilled") {
  setPendingRequests(
    Array.isArray(pendingResult.value.data)
      ? pendingResult.value.data
      : []
  );
} else {
  setPendingRequests([]);
  failed.push("Pending requests");
}

    setErrors(failed);
    setLoading(false);
  }




  async function handleRequestDecision(issueId, action) {
  setProcessingRequest(issueId);
  setRequestMessage("");

  try {
    const response = await axios.post(
      `${API_URL}/transactions/${action}/${issueId}`
    );

    setRequestMessage(
      response.data.message ||
        `Request ${action === "approve" ? "approved" : "rejected"} successfully.`
    );

    await loadDashboard();
  } catch (error) {
    setRequestMessage(
      error.response?.data?.message ||
        `Could not ${action} this request.`
    );
  } finally {
    setProcessingRequest("");
  }
}




async function handleAddBook(event) {
  event.preventDefault();

  if (!bookForm.title.trim() || !bookForm.author.trim()) {
    setBookMessage({
      type: "error",
      text: "Please enter the book title and author.",
    });
    return;
  }

  const quantity = Number(bookForm.quantity);

  if (!Number.isInteger(quantity) || quantity < 0) {
    setBookMessage({
      type: "error",
      text: "Quantity must be a non-negative whole number.",
    });
    return;
  }

  setSavingBook(true);
  setBookMessage({ type: "", text: "" });

  try {
   
const response = await axios.post(`${API_URL}/books/add`, {
  ...bookForm,
  title: bookForm.title.trim(),
  author: bookForm.author.trim(),
  isbn: bookForm.isbn.trim(),
  quantity,
  availableQuantity: quantity,
});


    setBookMessage({
      type: "success",
      text: response.data.message || "Book added successfully!",
    });

    setBookForm({
      title: "",
      author: "",
      category: "",
      isbn: "",
      quantity: "1",
      coverImage: "",
      pdf: "",
    });

    await loadDashboard();
    setActiveTab("books");
    setShowAddBook(false);
    setSearch("");
  } catch (error) {
    setBookMessage({
      type: "error",
      text:
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Could not add the book. Check your backend connection.",
    });
  } finally {
    setSavingBook(false);
  }
}

  const filteredBooks = useMemo(() => {
    const query = search.trim().toLowerCase();

    return books.filter((book) =>
      [book.title, book.author, book.category, book.isbn]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query))
    );
  }, [books, search]);

  const filteredMembers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return members.filter((member) =>
      [member.name, member.email, member.username]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query))
    );
  }, [members, search]);

  const activeTransactions = transactions.filter(
    (item) => !item.returned
  );

  const availableCopies = books.reduce(
    (total, book) => total + (Number(book.availableQuantity) || 0),
    0
  );

  const totalCopies = books.reduce(
    (total, book) =>
      total +
      (Number(book.totalQuantity ?? book.quantity ?? book.availableQuantity) || 0),
    0
  );

  const pageTitles = {
    overview: "Dashboard Overview",
    books: "Book Inventory",
    members: "Library Members",
    transactions: "Transactions",
    requests: "Book Requests",
  };

  return (
    <div className="admin-wrapper">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <div className="admin-brand-icon">B</div>
          <div>
            <h2>BookNest</h2>
            <span>ADMIN PORTAL</span>
          </div>
        </div>

        <p className="admin-menu-label">WORKSPACE</p>

        <nav className="admin-menu">
          <button
            className={activeTab === "overview" ? "active" : ""}
            onClick={() => {
              setActiveTab("overview");
              setSearch("");
            }}
          >
            <span className="admin-nav-icon">▦</span>
            Dashboard
          </button>

          <button
            className={activeTab === "books" ? "active" : ""}
            onClick={() => {
              setActiveTab("books");
              setSearch("");
            }}
          >
            <span className="admin-nav-icon">▤</span>
            Books
            <span className="admin-nav-count">{books.length}</span>
          </button>

          <button
            className={activeTab === "members" ? "active" : ""}
            onClick={() => {
              setActiveTab("members");
              setSearch("");
            }}
          >
            <span className="admin-nav-icon">♙</span>
            Members
          </button>

          <button
            className={activeTab === "transactions" ? "active" : ""}
            onClick={() => {
              setActiveTab("transactions");
              setSearch("");
            }}
          >
            <span className="admin-nav-icon">↔</span>
            Transactions
          </button>
          <button
  className={activeTab === "requests" ? "active" : ""}
  onClick={() => {
    setActiveTab("requests");
    setSearch("");
    setRequestMessage("");
  }}
>
  <span className="admin-nav-icon">✉</span>
  Book Requests
  <span className="admin-nav-count">
    {pendingRequests.length}
  </span>
</button>
        </nav>

        <div className="admin-sidebar-bottom">
          <div className="admin-profile-avatar">A</div>
          <div className="admin-profile-info">
            <strong>Administrator</strong>
            <span>Library Management</span>
          </div>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <p className="admin-breadcrumb">Workspace / Library</p>
            <h1>{pageTitles[activeTab]}</h1>
          </div>

          <div className="admin-top-actions">
            <span className="admin-status">
              <span className="admin-status-dot" />
              Admin Panel
            </span>

            <button
              className="admin-refresh-button"
              onClick={loadDashboard}
              disabled={loading}
            >
              ↻ Refresh
            </button>
          </div>
        </header>

        {errors.length > 0 && (
          <div className="admin-alert">
            Could not load: {errors.join(", ")}. Check the corresponding
            API route and your backend connection.
          </div>
        )}

        {loading ? (
          <div className="admin-loading">
            <div className="admin-spinner" />
            Loading library data...
          </div>
        ) : (
          <>



{activeTab === "requests" && (
  <section className="admin-panel admin-full-panel">
    <div className="admin-panel-heading">
      <div>
        <h2>Pending Book Requests</h2>
        <p>Review requests before issuing books.</p>
      </div>

      <span className="admin-table-badge">
        {pendingRequests.length} pending
      </span>
    </div>

    {requestMessage && (
      <div className="admin-form-message" role="status">
        {requestMessage}
      </div>
    )}

    {pendingRequests.length === 0 ? (
      <div className="admin-empty">
        No pending book requests.
      </div>
    ) : (
      <div className="admin-table-scroll">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Book</th>
              <th>Member</th>
              <th>Requested</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {pendingRequests.map((request) => (
              <tr key={request._id}>
                <td>
                  <strong>
                    {request.book?.title || "Book unavailable"}
                  </strong>
                  <div>{request.book?.author || ""}</div>
                </td>

                <td>
                  {request.user?.name ||
                    request.user?.email ||
                    "Member"}
                  <div>{request.user?.email || ""}</div>
                </td>

                <td>
                  {request.requestedAt
                    ? new Date(
                        request.requestedAt
                      ).toLocaleDateString()
                    : "—"}
                </td>
<td>
  <span className="admin-pill pending">
    Requested
  </span>
</td>
                <td>
                  <div className="admin-book-actions">
                    <button
                      type="button"
                      className="admin-submit-button"
                      disabled={processingRequest !== ""}
                      onClick={() =>
                        handleRequestDecision(
                          request._id,
                          "approve"
                        )
                      }
                    >
                      {processingRequest === request._id
                        ? "Processing..."
                        : "Approve"}
                    </button>

                    <button
                      type="button"
                      className="admin-refresh-button"
                      disabled={processingRequest !== ""}
                      onClick={() =>
                        handleRequestDecision(
                          request._id,
                          "reject"
                        )
                      }
                    >
                      Reject
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </section>
)}


            {activeTab === "overview" && (
              <>
                <section className="admin-welcome">
                  <div>
                    <span className="admin-eyebrow">
                      LIBRARY MANAGEMENT SYSTEM
                    </span>
                    <h2>Your library, at a glance.</h2>
                    <p>
                      Manage your collection, members, and borrowing
                      activity from one place.
                    </p>
                    <button
                      className="admin-primary-button"
                      onClick={() => {
                        setActiveTab("books");
                        setSearch("");
                      }}
                    >
                      View book inventory →
                    </button>
                  </div>
                  <div className="admin-welcome-art" aria-hidden="true">
                    <span>▤</span>
                    <span>▤</span>
                    <span>▤</span>
                  </div>
                </section>

                <div className="admin-section-heading">
                  <div>
                    <h2>Library Statistics</h2>
                    <p>Current figures from your database.</p>
                  </div>
                </div>

                <section className="admin-cards">
                  <article className="admin-stat-card">
                    <div className="admin-stat-icon blue">▤</div>
                    <div>
                      <span>Book Titles</span>
                      <h3>{books.length}</h3>
                      <small>Unique catalog entries</small>
                    </div>
                  </article>

                  <article className="admin-stat-card">
                    <div className="admin-stat-icon green">✓</div>
                    <div>
                      <span>Available Copies</span>
                      <h3>{availableCopies}</h3>
                      <small>Ready to be issued</small>
                    </div>
                  </article>

                  <article className="admin-stat-card">
                    <div className="admin-stat-icon purple">♙</div>
                    <div>
                      <span>Members</span>
                      <h3>{members.length}</h3>
                      <small>Registered accounts</small>
                    </div>
                  </article>

                  <article className="admin-stat-card">
                    <div className="admin-stat-icon orange">↔</div>
                    <div>
                      <span>Active Issues</span>
                      <h3>{activeTransactions.length}</h3>
                      <small>Books not yet returned</small>
                    </div>
                  </article>
                </section>

                <section className="admin-panel">
                  <div className="admin-panel-heading">
                    <div>
                      <h2>Recent Book Inventory</h2>
                      <p>Review the books in your collection.</p>
                    </div>
                    <button
                      className="admin-text-button"
                      onClick={() => {
                        setActiveTab("books");
                        setSearch("");
                      }}
                    >
                      View all →
                    </button>
                  </div>

                  <BookTable
                    books={books.slice(-5).reverse()}
                    onViewAll={() => setActiveTab("books")}
                  />
                </section>

                <section className="admin-panel">
                  <div className="admin-panel-heading">
                    <div>
                      <h2>Recent Transactions</h2>
                      <p>Latest recorded borrowing activity.</p>
                    </div>
                    <button
                      className="admin-text-button"
                      onClick={() => setActiveTab("transactions")}
                    >
                      View all →
                    </button>
                  </div>

                  <TransactionTable
                    transactions={transactions.slice(-5).reverse()}
                  />
                </section>
              </>
            )}

            {activeTab === "books" && (
              <section className="admin-panel admin-full-panel">
              
<div className="admin-panel-heading">
  <div>
    <h2>All Books</h2>
    <p>{books.length} titles in your collection.</p>
  </div>

  <div className="admin-book-actions">
    <span className="admin-table-badge">
      {totalCopies} total copies
    </span>

    <button
      type="button"
      className="admin-primary-button admin-add-button"
      onClick={() => {
        setBookMessage({ type: "", text: "" });
        setShowAddBook(!showAddBook);
      }}
    >
      {showAddBook ? "Cancel" : "+ Add Book"}
    </button>
  </div>
</div>

{bookMessage.text && (
  <div
    className={`admin-form-message ${bookMessage.type}`}
    role="status"
  >
    {bookMessage.text}
  </div>
)}

{showAddBook && (
  <form className="admin-book-form" onSubmit={handleAddBook}>
    <div className="admin-form-heading">
      <h3>Add a New Book</h3>
      <p>Enter the book details below.</p>
    </div>

    <div className="admin-form-grid">
      <label>
        Book Title *
        <input
          type="text"
          required
          value={bookForm.title}
          onChange={(e) =>
            setBookForm({ ...bookForm, title: e.target.value })
          }
          placeholder="Enter book title"
        />
      </label>

      <label>
        Author *
        <input
          type="text"
          required
          value={bookForm.author}
          onChange={(e) =>
            setBookForm({ ...bookForm, author: e.target.value })
          }
          placeholder="Enter author name"
        />
      </label>

      <label>
        Category
        <input
          type="text"
          value={bookForm.category}
          onChange={(e) =>
            setBookForm({ ...bookForm, category: e.target.value })
          }
          placeholder="e.g. Computer Science"
        />
      </label>

      <label>
        ISBN (optional)
        <input
          type="text"
          value={bookForm.isbn}
          onChange={(e) =>
            setBookForm({ ...bookForm, isbn: e.target.value })
          }
          placeholder="Enter ISBN"
        />
      </label>

      <label>
        Quantity *
        <input
          type="number"
          min="0"
          step="1"
          required
          value={bookForm.quantity}
          onChange={(e) =>
            setBookForm({ ...bookForm, quantity: e.target.value })
          }
        />
      </label>

      <label>
        Cover Image URL (optional)
        <input
          type="url"
          value={bookForm.coverImage}
          onChange={(e) =>
            setBookForm({ ...bookForm, coverImage: e.target.value })
          }
          placeholder="https://example.com/cover.jpg"
        />
      </label>

      <label className="admin-form-full">
        PDF URL (optional)
        <input
          type="url"
          value={bookForm.pdf}
          onChange={(e) =>
            setBookForm({ ...bookForm, pdf: e.target.value })
          }
          placeholder="https://example.com/book.pdf"
        />
      </label>
    </div>

    <div className="admin-form-footer">
      <span>* Required fields</span>

      <button
        type="submit"
        className="admin-submit-button"
        disabled={savingBook}
      >
        {savingBook ? "Saving..." : "Save Book"}
      </button>
    </div>
  </form>
)}


                <div className="admin-search">
                  <span>⌕</span>
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search title, author, ISBN or category..."
                  />
                </div>

                <BookTable books={filteredBooks} />
              </section>
            )}

            {activeTab === "members" && (
              <section className="admin-panel admin-full-panel">
                <div className="admin-panel-heading">
                  <div>
                    <h2>Registered Members</h2>
                    <p>Review member accounts in the library.</p>
                  </div>
                  <span className="admin-table-badge">
                    {members.length} members
                  </span>
                </div>

                <div className="admin-search">
                  <span>⌕</span>
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search by name or email..."
                  />
                </div>

                <div className="admin-table-scroll">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Member</th>
                        <th>Email</th>
                        <th>Member ID</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredMembers.map((member) => (
                        <tr key={member._id}>
                          <td>
                            <div className="admin-table-person">
                              <span className="admin-person-avatar">
                                {(member.name || member.username || "M")
                                  .charAt(0)
                                  .toUpperCase()}
                              </span>
                              <strong>
                                {member.name || member.username || "Member"}
                              </strong>
                            </div>
                          </td>
                          <td>{member.email || "—"}</td>
                          <td className="admin-id">
                            {member._id?.slice(-8) || "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {filteredMembers.length === 0 && (
                    <EmptyTable message="No members found." />
                  )}
                </div>
              </section>
            )}

            {activeTab === "transactions" && (
              <section className="admin-panel admin-full-panel">
                <div className="admin-panel-heading">
                  <div>
                    <h2>All Transactions</h2>
                    <p>Review issued and returned books.</p>
                  </div>
                  <span className="admin-table-badge">
                    {transactions.length} records
                  </span>
                </div>

                <TransactionTable transactions={transactions} />
              </section>
            )}
          </>
        )}

        <footer className="admin-footer">
          <span>BookNest · Library Administration</span>
          <span>Manage your library with care.</span>
        </footer>
      </main>
    </div>
  );
}

function BookTable({ books }) {
  return (
    <div className="admin-table-scroll">
      <table className="admin-table">
        <thead>
          <tr>
            <th>Book</th>
            <th>Author</th>
            <th>Category</th>
            <th>Available</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => {
            const available = Number(book.availableQuantity) || 0;

            return (
              <tr key={book._id}>
                <td>
                  <div className="admin-book-cell">
                    <div className="admin-book-thumbnail">
                      {book.title?.charAt(0)?.toUpperCase() || "B"}
                    </div>
                    <strong>{book.title || "Untitled"}</strong>
                  </div>
                </td>
                <td>{book.author || "—"}</td>
                <td>{book.category || "General"}</td>
                <td>{available}</td>
                <td>
                  <span
                    className={`admin-pill ${
                      available > 0 ? "available" : "unavailable"
                    }`}
                  >
                    {available > 0 ? "Available" : "Out of stock"}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {books.length === 0 && <EmptyTable message="No books found." />}
    </div>
  );
}

function TransactionTable({ transactions }) {
  return (
    <div className="admin-table-scroll">
      <table className="admin-table">
        <thead>
          <tr>
            <th>Book</th>
            <th>Member</th>
            <th>Transaction ID</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((item) => {
            const book =
              item.book && typeof item.book === "object"
                ? item.book
                : null;

            const member =
              item.user && typeof item.user === "object"
                ? item.user
                : item.member && typeof item.member === "object"
                ? item.member
                : null;

            return (
              <tr key={item._id}>
                <td>
                  <strong>
                    {book?.title || "Book details unavailable"}
                  </strong>
                </td>
                <td>
                  {member?.name ||
                    member?.username ||
                    member?.email ||
                    "Member"}
                </td>
                <td className="admin-id">{item._id?.slice(-8)}</td>
                <td>
                  <span
                    className={`admin-pill ${
                      item.returned ? "available" : "pending"
                    }`}
                  >
                    {item.returned ? "Returned" : "Issued"}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {transactions.length === 0 && (
        <EmptyTable message="No transactions found." />
      )}
    </div>
  );
}

function EmptyTable({ message }) {
  return <div className="admin-empty">{message}</div>;
}
