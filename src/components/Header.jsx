import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Header() {
  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("");

  useEffect(() => {
    const checkLogin = () => {
      const loggedIn = localStorage.getItem("isLoggedIn");
      const storedName = localStorage.getItem("username");
      const storedRole = localStorage.getItem("role");

      if (loggedIn === "true") {
        setIsLoggedIn(true);
        setUsername(storedName);
        setRole(storedRole);
      } else {
        setIsLoggedIn(false);
        setUsername("");
        setRole("");
      }
    };

    checkLogin();

    // 🔥 listen custom event
    window.addEventListener("authChange", checkLogin);

    return () => {
      window.removeEventListener("authChange", checkLogin);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    localStorage.removeItem("username");

    // 🔥 trigger update
    window.dispatchEvent(new Event("authChange"));

    navigate("/");
  };

  return (
    <header className="header">
      <div className="logo">Job Portal</div>

      <nav className="nav-links">
        <Link to="/">Home</Link>

        {/* 👇 Hide login buttons after login */}
        {!isLoggedIn && (
          <>
            <Link to="/user-login">User</Link>
            <Link to="/admin-login">Admin</Link>
            {isLoggedIn && role === "admin" && (
  <Link to="/api-jobs">API Jobs</Link>
)}
          </>
        )}

        {/* 👇 Show only when logged in */}
        {isLoggedIn && (
          <>
            {role === "user" && <Link to="/jobs">Jobs</Link>}
            {role === "admin" && <Link to="/admin-dashboard">Dashboard</Link>}

            <Link to="/my-applications">My Applications</Link>

            <span className="welcome-text">
              Welcome, {username}
            </span>

            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </>
        )}
      </nav>
    </header>
  );
}

export default Header;