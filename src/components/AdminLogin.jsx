import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

if (username === "admin" && password === "admin123") {
  localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem("role", "admin");
  localStorage.setItem("username", "Admin");

  // 🔥 trigger update
  window.dispatchEvent(new Event("authChange"));

  navigate("/admin-dashboard");
} else {
      setMessage("Admin access denied");
      setSuccess(false);
    }
  };

  return (
    <div className="form-container">
  <form onSubmit={handleLogin} className="form-box">

    <h2>Admin Login</h2>

    <input
      type="text"
      placeholder="Admin Username"
      value={username}
      onChange={(e) => setUsername(e.target.value)}
      required
    />
    <br />

    <input
      type="password"
      placeholder="Password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      required
    />
    <br />

    <button type="submit">Login</button>

    {message && (
      <p className={success ? "success-msg" : "error-msg"}>
        {message}
      </p>
    )}

  </form>
</div>
  );
}

export default AdminLogin;