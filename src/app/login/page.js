"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Login failed");
        return;
      }

      // Redirect to Notes page on success
      router.push("/notes");
    } catch (err) {
      console.error(err);
      setError("Server error");
    }
  };

  return (
    <div className="container">
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Login</button>
        {error && <p className="error">{error}</p>}
      </form>

      <style>{`
        .container {
          max-width: 450px;
          margin: 80px auto;
          padding: 35px;
          background: #ffffff;
          border-radius: 12px;
          box-shadow: 0 12px 35px rgba(0,0,0,0.08);
        }

        h2 {
          text-align: center;
          margin-bottom: 30px;
          font-size: 26px;
        }

        form {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        input {
          padding: 14px;
          border-radius: 8px;
          border: 1px solid #ccc;
          font-size: 16px;
          outline: none;
        }

        input:focus {
          border-color: black;
        }

        button {
          padding: 14px;
          background: black;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          cursor: pointer;
          transition: background 0.2s ease;
        }

        button:hover {
          background: #333;
        }

        .error {
          margin-top: 10px;
          color: red;
          text-align: center;
        }
      `}</style>
    </div>
  );
}
