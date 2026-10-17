"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export default function Books() {
  const [books, setBooks] = useState([]);

  const fetchBooks = async () => {
    const res = await axios.get("http://localhost:5000/api/books");
    setBooks(res.data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>📚 Books</h1>

      {books.map((book) => (
        <div key={book._id} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
          <h3>{book.title}</h3>
          <p>{book.author}</p>
          <p>Available: {book.availableQuantity}</p>
        </div>
      ))}
    </div>
  );
}