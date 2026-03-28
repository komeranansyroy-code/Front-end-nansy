import React from "react";
import backgroundImage from "../images/image.png";
import HowItWorks from "../components/HowItWorks";
import "../styles.css";

function Home() {
  return (
    <>
      <section 
        className="hero-section"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,50,0.6), rgba(186, 186, 213, 0.6)), url(${backgroundImage})`,
      }}>
        <h1 className="hero-title">Job Portal</h1>
        <p className="hero-subtitle">
          Find Your Dream Job!!
        </p>

      </section>

      <div id="how">
        <HowItWorks />
      </div>
    </>
  );
}

export default Home;