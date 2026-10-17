"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export default function Members() {
  const [members, setMembers] = useState([]);

  const fetchMembers = async () => {
    const res = await axios.get("http://localhost:5000/api/members");
    setMembers(res.data);
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>👥 Members</h1>

      {members.map((m) => (
        <div key={m._id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
          <h3>{m.name}</h3>
          <p>{m.email}</p>
          <p>{m.phone}</p>
        </div>
      ))}
    </div>
  );
}