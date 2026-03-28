import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function UserSignup() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = (e) => {
    e.preventDefault();

    localStorage.setItem("user", JSON.stringify(formData));

    setMessage("Signed in successfully!");

    setTimeout(() => {
      navigate("/user-login");
    }, 1500);
  };

  return (
    <div className="form-container">
  <form onSubmit={handleSignup} className="form-box">

    <h2>User Sign Up</h2>

    <input
      type="text"
      name="name"
      placeholder="Full Name"
      onChange={handleChange}
      required
    />
    <br />

    <input
      type="email"
      name="email"
      placeholder="Email"
      onChange={handleChange}
      required
    />
    <br />

    <input
      type="password"
      name="password"
      placeholder="Password"
      onChange={handleChange}
      required
    />
    <br />

    <button type="submit">Register</button>
    {message && <p className="success-msg">{message}</p>}
    <p className="switch-text">
  Already have an account?{" "}
  <Link to="/user-login" className="switch-link">
    Login
  </Link>
</p>


  </form>
</div>
  );
}

export default UserSignup;