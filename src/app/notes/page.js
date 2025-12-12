export default function Notes() {
  const sampleNotes = [
    { id: 1, title: "Shopping List", content: "Buy milk, eggs, bread" },
    { id: 2, title: "Project Ideas", content: "AI note-taking app" }
  ];

  return (
    <div className="container">
      <h2>Your Notes</h2>

      <a href="/notes/new" className="add-btn">+ Add Note</a>

      <div className="notes-grid">
        {sampleNotes.map(note => (
          <div key={note.id} className="note-card">
            <h3>{note.title}</h3>
            <p>{note.content}</p>
            <a href={`/notes/${note.id}`} className="edit-btn">Edit</a>
          </div>
        ))}
      </div>

      <style>{`
        .add-btn {
          display: inline-block;
          margin-bottom: 20px;
          padding: 10px 15px;
          background: black;
          color: white;
          border-radius: 6px;
          text-decoration: none;
        }
        .notes-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }
        .note-card {
          background: #fafafa;
          padding: 15px;
          border-radius: 8px;
          border: 1px solid #ddd;
        }
        .edit-btn {
          display: inline-block;
          margin-top: 10px;
          font-size: 14px;
          text-decoration: none;
          color: blue;
        }
      `}</style>
    </div>
  );
}
