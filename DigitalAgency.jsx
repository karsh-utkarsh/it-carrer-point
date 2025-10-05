import React from "react";
import "./DigitalAgency.css";
import Rating from "./Rating";

const DigitalAgency = () => {
  return (
    <section className="agency-hero">
      <div className="agency-content reveal left">
        <h1>
          <span className="highlight">Digital</span> Information Age
        </h1>
        <p className="subtitle">
          "To empower the next generation of innovators, leaders, and
          problem-solvers by making advanced technology education accessible,
          practical, and future-ready — preparing every learner to thrive in a
          world driven by innovation and digital transformation."
        </p>
        <p className="side-text">
          We speak you understand, because we’ve been there
        </p>
      </div>

      {/* Collage / Graphic */}
      <div className="agency-graphic reveal">
        <Rating />
      </div>

      <div className="agency-content1 reveal right">
        <h1>
          <span className="highlight1">SHAPING</span>DIGITAL FUTURE
        </h1>
        <p className="subtitle1">
          "Equipping future thinkers, creators, and leaders with the knowledge
          and tools to succeed in a world shaped by technology, innovation, and
          digital transformation."
        </p>
        <p className="side-text1">
          Because tomorrow’s challenges deserve today’s solutions.
        </p>
      </div>
    </section>
  );
};

export default DigitalAgency;
