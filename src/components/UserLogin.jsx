import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function UserLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (
  storedUser &&
  email === storedUser.email &&
  password === storedUser.password
) {
  localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem("role", "user");
  localStorage.setItem("username", storedUser.name);

  // 🔥 trigger header update
  window.dispatchEvent(new Event("authChange"));

  navigate("/jobs");
}
else {
      setMessage("Invalid user credentials");
      setSuccess(false);
    }
  };

  return (
    <div className="form-container">
  <form onSubmit={handleLogin} className="form-box">
    
    <h2>User Login</h2>

    <input
      type="email"
      placeholder="Email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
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

    <p>
      Don't have an account? <Link to="/signup">Sign Up</Link>
    </p>

  </form>
</div>
  );
}

export default UserLogin;