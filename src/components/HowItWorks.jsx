import React from "react";
import "../styles.css";

function HowItWorks() {
  return (
    <section className="how-section">
      <h2 className="how-title">How It Works</h2>

      <div className="how-container">

        <div className="how-card">
          <div className="how-icon">👤</div>
          <h3>Create Account</h3>
          <p>Sign up as a user and create your profile to start applying.</p>
        </div>

        <div className="how-card">
          <div className="how-icon">📄</div>
          <h3>Apply for Jobs</h3>
          <p>Browse available jobs approved by admin and apply easily.</p>
        </div>

        <div className="how-card">
          <div className="how-icon">🎯</div>
          <h3>Get Hired</h3>
          <p>Wait for admin approval and start your professional journey.</p>
        </div>

      </div>
    </section>
  );
}

export default HowItWorks;