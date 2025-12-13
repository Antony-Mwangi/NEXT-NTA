"use client";

import { useState } from "react";

export default function NewNote() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("Note saved! Backend integration coming soon.");
    setTitle("");
    setContent("");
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

      {message && <p className="message">{message}</p>}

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

        .message {
          margin-top: 10px;
          color: green;
          text-align: center;
        }
      `}</style>
    </div>
  );
}
