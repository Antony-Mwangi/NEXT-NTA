"use client";
import { useState } from "react";

export default function NewNote() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Note saved (frontend only). When backend is ready, this will submit.");
  };

  return (
    <div className="container">
      <h2>Create New Note</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Note Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Write your note here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        ></textarea>

        <button type="submit">Save Note</button>
      </form>

      <style>{`
        form {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        input, textarea {
          padding: 12px;
          border-radius: 6px;
          border: 1px solid #ccc;
          font-size: 16px;
        }
        textarea {
          height: 150px;
          resize: none;
        }
        button {
          padding: 12px;
          background: black;
          color: white;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-size: 16px;
        }
        button:hover {
          background: #333;
        }
      `}</style>
    </div>
  );
}
