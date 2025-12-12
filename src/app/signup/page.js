export default function Signup() {
  return (
    <div className="container">
      <h2>Create Account</h2>

      <form>
        <input type="text" placeholder="Username" required />
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <button type="submit">Signup</button>
      </form>

      <style>{`
        form {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        input {
          padding: 12px;
          border-radius: 6px;
          border: 1px solid #ccc;
        }
        button {
          padding: 12px;
          background: black;
          color: white;
          border: none;
          border-radius: 6px;
          cursor: pointer;
        }
        button:hover {
          background: #333;
        }
      `}</style>
    </div>
  );
}
