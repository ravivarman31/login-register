import { useState } from "react";

function Register() {
  // 1️⃣ state variables
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  // 2️⃣ submit handler
  const handleSubmit = (e) => {
    e.preventDefault();

    if (name && email && password) {
      setMessage("✅ Registration successful");
    } else {
      setMessage("❌ All fields are required");
    }
  };

  // 3️⃣ UI
  return (
    <form
      onSubmit={handleSubmit}
      style={{ border: "1px solid #ccc", padding: "20px" }}
    >
      <h2>Register</h2>

      <input
        type="text"
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />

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

      <button>Register</button>

      <br /><br />
      {message && <p>{message}</p>}
    </form>
  );
}

export default Register;
