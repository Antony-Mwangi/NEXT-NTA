"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function EditNote({ params }) {
  const { id } = params;
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function fetchNote() {
      try {
        const res = await fetch(`/api/notes/${id}`);
        const data = await res.json();
        setTitle(data.title);
        setContent(data.content);
      } catch (err) {
        console.error(err);
      }
    }
    fetchNote();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`/api/notes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });

      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error || "Failed to update note");
        return;
      }

      router.push("/notes");
    } catch (err) {
      console.error(err);
      setMessage("Server error");
    }
  };

  return (
    <div className="container">
      <h2>Edit Note</h2>

      <form onSubmit={handleUpdate}>
        <input
          type="text"
          placeholder="Note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Update your note..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />

        <button type="submit">Update Note</button>
      </form>

      {message && <p className="error">{message}</p>}

      <style>{`
        .container {
          max-width: 500px;
          margin: 60px auto;
          padding: 30px;
          background: #ffffff;
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.08);
        }

        h2 {
          text-align: center;
          margin-bottom: 25px;
          font-size: 24px;
        }

        form {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        input, textarea {
          padding: 14px;
          border-radius: 8px;
          border: 1px solid #ccc;
          font-size: 16px;
          outline: none;
        }

        input:focus,
        textarea:focus {
          border-color: black;
        }

        textarea {
          height: 160px;
          resize: none;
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
