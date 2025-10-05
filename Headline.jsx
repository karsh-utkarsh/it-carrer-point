import React from "react";
import "./Headline.css";
import useScrollReveal from "./useScrollReveal";

export default function Headline() {
    useScrollReveal();
  return (
    <section className="headline reveal">
      {/* Name & Image */}
      <h1 className="headline-title">GAURAV JHA</h1>
      <img src="/profile.png" alt="Gaurav Jha" className="headline-image reveal" />

      {/* Founder’s Note */}
      <div className="agency-content2">
        <section className="founder-note reveal">
          <div className="founder-content">
            <h2 className="founder-title">Founder’s Note</h2>
            <p className="founder-message">
              "When I founded <span className="highlight">IT Career Point</span>, my
              vision was simple — to bridge the gap between talent and opportunity
              in the digital era. I’ve seen firsthand how overwhelming the tech
              world can feel when you’re starting out. That’s why I built this
              platform: to make technology education accessible, practical, and
              inspiring."
            </p>
            <p className="founder-message">
              "At IT Career Point, we don’t just teach skills; we nurture
              confidence, creativity, and a growth mindset. Every learner who walks
              through our doors isn’t just preparing for a career — they’re
              preparing to lead, to innovate, and to make a lasting impact in the
              digital world."
            </p>
            <p className="founder-signature">— GAURAV JHA, Founder</p>
          </div>
        </section>
      </div>
    </section>
  );
}
