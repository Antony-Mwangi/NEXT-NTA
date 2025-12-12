"use client";
import { useState, useEffect } from "react";

export default function EditNote({ params }) {
  const { id } = params;

  // Sample existing note (replace with backend later)
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // Pretend to fetch existing note
  useEffect(() => {
    // SIMULATED DATA
    const existingNote = {
      title: "Sample Note " + id,
      content: "This is the content of note " + id,
    };

    setTitle(existingNote.title);
    setContent(existingNote.content);
  }, [id]);

  const handleUpdate = (e) => {
    e.preventDefault();
    alert(`Note ${id} updated (frontend only). Backend coming later.`);
  };

  return (
    <div className="container">
      <h2>Edit Note</h2>

      <form onSubmit={handleUpdate}>
        <input
          type="text"
          placeholder="Note Title"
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
