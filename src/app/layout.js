export const metadata = {
  title: "Note App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <style>{`
          body {
            margin: 0;
            font-family: Arial, sans-serif;
            background: #f2f2f7;
          }
          .navbar {
            width: 100%;
            background: black;
            padding: 15px;
          }
          .navbar a {
            color: white;
            margin-right: 20px;
            text-decoration: none;
            font-size: 18px;
          }
          .container {
            max-width: 800px;
            margin: 40px auto;
            background: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 0 10px rgba(0,0,0,0.1);
          }
        `}</style>

        <div className="navbar">
          <a href="/">Home</a>
          <a href="/signup">Signup</a>
          <a href="/login">Login</a>
          <a href="/notes">Notes</a>
        </div>

        {children}
      </body>
    </html>
  );
}
