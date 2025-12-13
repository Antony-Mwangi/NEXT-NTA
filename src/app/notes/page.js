"use client";

import { useState, useEffect } from "react";

export default function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");

  // Fetch notes
  useEffect(() => {
    async function fetchNotes() {
      try {
        const res = await fetch("/api/notes");
        const data = await res.json();
        setNotes(data);
      } catch (err) {
        console.error(err);
      }
    }
    fetchNotes();
  }, []);

  const handleCreateNote = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error || "Error creating note");
        return;
      }
      setNotes([data, ...notes]);
      setMessage("Note created successfully!");
      setTitle("");
      setContent("");
    } catch (err) {
      console.error(err);
      setMessage("Server error");
    }
  };

  return (
    <div className="container">
      <h2>My Notes</h2>

      <form onSubmit={handleCreateNote}>
        <input
          type="text"
          placeholder="Note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Note content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        ></textarea>
        <button type="submit">Add Note</button>
      </form>

      {message && <p className="message">{message}</p>}

      <h3>Existing Notes</h3>
      <ul>
        {notes.map((note) => (
          <li key={note.id}>
            <strong>{note.title}</strong>
            <p>{note.content}</p>
          </li>
        ))}
      </ul>

      <style>{`
        .container {
          max-width: 600px;
          margin: 60px auto;
          padding: 30px;
          background: #ffffff;
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.08);
        }

        h2 {
          text-align: center;
          margin-bottom: 25px;
          font-size: 26px;
        }

        form {
          display: flex;
          flex-direction: column;
          gap: 15px;
          margin-bottom: 25px;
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
          height: 120px;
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

        h3 {
          margin-bottom: 15px;
          font-size: 20px;
        }

        ul {
          list-style: none;
          padding: 0;
        }

        li {
          padding: 15px;
          border: 1px solid #ddd;
          border-radius: 8px;
          margin-bottom: 12px;
          background: #fafafa;
          transition: transform 0.1s ease;
        }

        li:hover {
          transform: scale(1.01);
        }

        li strong {
          display: block;
          font-size: 18px;
          margin-bottom: 5px;
        }

        li p {
          font-size: 16px;
          color: #555;
          margin: 0;
        }
      `}</style>
    </div>
  );
}
