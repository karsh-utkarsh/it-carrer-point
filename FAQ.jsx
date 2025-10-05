import React, { useState } from "react";
import "./FAQ.css";

const faqs = [
  {
    question: "What is IT Career Point?",
    answer:
      "IT Career Point is a platform designed to help learners build real-world skills in technology, preparing them for careers in the digital era."
  },
  {
    question: "Do I need prior experience?",
    answer:
      "No prior experience is required. Our programs are built to guide complete beginners and also challenge experienced learners."
  },
  {
    question: "Are the courses practical?",
    answer:
      "Yes! We focus on hands-on projects and real-world applications so you gain job-ready experience."
  },
  {
    question: "How do I enroll?",
    answer:
      "Simply sign up on our platform, choose a course, and you can get started right away."
  }
];

export default function Faq() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section reveal">
      <div className="faq-header">
        <span className="faq-subtitle">FAQ</span>
        <h2 className="faq-title">Frequently Asked Questions</h2>
        <p className="faq-desc">
          Everything you need to know about <strong>IT Career Point</strong> and
          how we can help you start your tech journey.
        </p>
      </div>

      <div className="faq-list">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className={`faq-item ${activeIndex === index ? "active" : ""}`}
            onClick={() => toggleFAQ(index)}
          >
            <div className="faq-question">
              <span>{faq.question}</span>
              <span className="faq-toggle">
                {activeIndex === index ? "−" : "+"}
              </span>
            </div>
            <div className="faq-answer">
              <p>{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
