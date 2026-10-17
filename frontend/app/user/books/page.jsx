
"use client";

import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api";

export default function UserBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [requestingBook, setRequestingBook] = useState("");

  async function loadBooks() {
    try {
      const res = await axios.get(`${API_URL}/books`);
      setBooks(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      setMessage("Could not load books. Check your backend.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBooks();
  }, []);

  async function handleIssueRequest(bookId) {
    const userId = localStorage.getItem("userId");
    const role = localStorage.getItem("role");

    if (!userId || role?.toLowerCase() !== "user") {
      setMessage("Please log in with your user account first.");
      return;
    }

    setRequestingBook(bookId);
    setMessage("");

    try {
      const res = await axios.post(
        `${API_URL}/transactions/issue`,
        {
          userId,
          bookId,
        }
      );

    setMessage("Status: Requested — Waiting for admin approval.");
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Could not submit request. Please try again."
      );
    } finally {
      setRequestingBook("");
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>📚 Available Books</h1>

      {message && (
        <p role="status" aria-live="polite">
          {message}
        </p>
      )}

      {loading ? (
        <p>Loading books...</p>
      ) : books.length === 0 ? (
        <p>No books found.</p>
      ) : (
        books.map((book) => {
          const available = Number(book.availableQuantity) || 0;

          return (
            <div
              key={book._id}
              style={{
                padding: "12px 0",
                borderBottom: "1px solid #ddd",
              }}
            >
              <h3>{book.title}</h3>
              <p>{book.author}</p>
              <p>Available copies: {available}</p>

              <button
                type="button"
                disabled={
                  available < 1 || requestingBook !== ""
                }
                onClick={() => handleIssueRequest(book._id)}
              >
                {requestingBook === book._id
                  ? "Submitting..."
                  : available < 1
                  ? "Out of stock"
                  : "Request Book"}
              </button>
            </div>
          );
        })
      )}
    </div>
  );
}
