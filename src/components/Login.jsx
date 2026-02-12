import { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(""); // 👈 NEW

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email && password) {
      setMessage("✅ Login successful");
    } else {
      setMessage("❌ Please enter email & password");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: "1px solid #ccc", padding: "20px" }}>
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      <button>Login</button>

      <br /><br />
      {message && <p>{message}</p>} {/* 👈 response */}
    </form>
  );
}

export default Login;
