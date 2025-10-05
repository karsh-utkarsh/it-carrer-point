import React, { useState } from "react";
import "./section.css";
import SignupPage from "./SignupPage";
import useScrollReveal from "./useScrollReveal";

const Section = () => {
  const [showForm, setShowForm] = useState(false);
  useScrollReveal();

  return (
    <div className="section-wrapper">
      <div className={`fade-container ${showForm ? "hide" : "show"}`}>
        {/* Normal Section Content */}
        <section className="section">
          {/* Heading */}
          <div className="section-header reveal">
            <h1 className="section-title">
              JOIN THE FUTURE AT IT CAREER POINT
            </h1>
            <div className="section-buttons">
              <button
                className="btn primary"
                onClick={() => setShowForm(true)}
              >
                APPLY NOW
              </button>
              <button className="btn secondary">LEARN MORE ABOUT US</button>
            </div>
          </div>

          {/* Features */}
          <div className="features-grid">
            <div className="outer reveal left">
              <div className="dot"></div>
              <div className="card">
                <div className="ray"></div>
                <div className="line topl"></div>
                <div className="line bottoml"></div>
                <div className="line leftl"></div>
                <div className="line rightl"></div>
                <div className="text">AI</div>
                <p>Artificial Intelligence Solutions</p>
              </div>
            </div>

            <div className="outer reveal">
              <div className="dot"></div>
              <div className="card">
                <div className="ray"></div>
                <div className="line topl"></div>
                <div className="line bottoml"></div>
                <div className="line leftl"></div>
                <div className="line rightl"></div>
                <div className="text">Cloud</div>
                <p>Next-Gen Cloud Computing</p>
              </div>
            </div>

            <div className="outer reveal right">
              <div className="dot"></div>
              <div className="card">
                <div className="ray"></div>
                <div className="line topl"></div>
                <div className="line bottoml"></div>
                <div className="line leftl"></div>
                <div className="line rightl"></div>
                <div className="text">Cyber</div>
                <p>Cybersecurity & Digital Trust</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {showForm && (
        <div className="form-fullscreen fade-in">
          <button className="close-btn" onClick={() => setShowForm(false)}>
            ✖
          </button>
          <SignupPage />
        </div>
      )}
    </div>
  );
};

export default Section;
