"use client";

import { useState } from "react";
import axios from "axios";

export default function AddBook() {
  const [book, setBook] = useState({
    title: "",
    author: "",
    category: "",
    isbn: "",
    quantity: "",
    publicationYear: ""
  });

  const addBook = async () => {
    await axios.post("http://localhost:5000/api/books", book);
    alert("Book Added");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Add Book</h1>

      <input placeholder="Title" onChange={(e) => setBook({ ...book, title: e.target.value })} />
      <input placeholder="Author" onChange={(e) => setBook({ ...book, author: e.target.value })} />
      <input placeholder="Category" onChange={(e) => setBook({ ...book, category: e.target.value })} />
      <input placeholder="ISBN" onChange={(e) => setBook({ ...book, isbn: e.target.value })} />
      <input placeholder="Quantity" onChange={(e) => setBook({ ...book, quantity: e.target.value })} />
      <input placeholder="Year" onChange={(e) => setBook({ ...book, publicationYear: e.target.value })} />

      <button onClick={addBook}>Add</button>
    </div>
  );
}