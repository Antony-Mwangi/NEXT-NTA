export default function Home() {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="hero">
        <h1>Simple & Smart Note Taking</h1>
        <p>Organize your thoughts, ideas, and plans with ease.</p>
        <a href="/signup" className="cta-btn">Get Started</a>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div className="feature">
          <h3>✏️ Create Notes Easily</h3>
          <p>Write, edit, and manage all your notes in one clean interface.</p>
        </div>

        <div className="feature">
          <h3>🔐 Secure Accounts</h3>
          <p>Your notes are stored safely and only accessible to you.</p>
        </div>

        <div className="feature">
          <h3>⚡ Fast & Responsive</h3>
          <p>Enjoy a smooth user experience on all devices.</p>
        </div>
      </section>

      <style>{`
        .hero {
          text-align: center;
          padding: 80px 20px;
          background: linear-gradient(135deg, #000000, #3a3a3a);
          color: white;
        }

        .hero h1 {
          font-size: 42px;
          margin-bottom: 10px;
        }

        .hero p {
          font-size: 18px;
          margin-bottom: 20px;
          color: #d6d6d6;
        }

        .cta-btn {
          padding: 12px 25px;
          background: white;
          color: black;
          text-decoration: none;
          border-radius: 6px;
          font-size: 18px;
          transition: 0.3s;
        }

        .cta-btn:hover {
          background: #e6e6e6;
        }

        .features {
          padding: 60px 20px;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 25px;
          max-width: 900px;
          margin: 0 auto;
        }

        .feature {
          background: white;
          padding: 20px;
          border-radius: 10px;
          box-shadow: 0 0 12px rgba(0,0,0,0.1);
          text-align: center;
        }

        .feature h3 {
          margin-bottom: 10px;
        }

        .feature p {
          color: #555;
          font-size: 15px;
        }
      `}</style>
    </div>
  );
}
