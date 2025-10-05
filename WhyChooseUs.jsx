import React from "react";
import {
  FaDollarSign,
  FaChartLine,
  FaExchangeAlt,
  FaLock,
  FaCogs,
  FaHeadset,
} from "react-icons/fa";
import useScrollReveal from "./useScrollReveal";
import "./WhyChooseUs.css";

const features = [
    
  {
    icon: <FaDollarSign />,
    title: "Instant Savings",
    desc: "Get immediate savings on every purchase, powered by AI to optimize your transactions.",
  },
  {
    icon: <FaChartLine />,
    title: "Real-Time Insights",
    desc: "Make smarter decisions with live data and actionable insights, delivered in real-time to stay ahead of the curve.",
  },
  {
    icon: <FaExchangeAlt />,
    title: "Flexible Plans",
    desc: "Choose plans that adapt to your business needs, offering unparalleled scalability and cost-effectiveness.",
  },
  {
    icon: <FaLock />,
    title: "Secure Transactions",
    desc: "Prioritize safety with cutting-edge encryption and robust security features for every interaction.",
  },
  {
    icon: <FaCogs />,
    title: "Adaptive Features",
    desc: "Leverage AI-driven features that evolve with your business, ensuring efficiency and innovation at every step.",
  },
  {
    icon: <FaHeadset />,
    title: "Dedicated Support",
    desc: "Access expert assistance 24/7 to ensure you’re never alone on your growth journey.",
  },
];

const tags = [
  "Instant Savings",
  "Flexible Payments",
  "Smart Spending",
  "Customizable Plans",
  "Smart Insights",
  "Secure Transactions",
  "Dedicated Support",
  "Growth With AI",
];

export default function WhyChooseUs() {
    useScrollReveal();
  return (
    <section className="why-section reveal">
      <div className="why-header reveal">
        <span className="why-subtitle">Benefits</span>
        <h2 className="why-title">Why Choose Us?</h2>
        <p className="why-desc">
          Innovative tools and powerful insights designed to elevate your business
        </p>
      </div>

      <div className="why-grid">
        {features.map((f, i) => (
          <div
            className="why-card reveal"
            key={i}
            style={{ transitionDelay: `${i * 0.2}s` }} // staggered animation
          >
            <div className="why-icon">{f.icon}</div>
            <h3 className="why-card-title">{f.title}</h3>
            <p className="why-card-desc">{f.desc}</p>
          </div>
        ))}
      </div>

      <div className="why-tags reveal" style={{ transitionDelay: "1.5s" }}>
        {tags.map((tag, i) => (
          <span className="why-tag" key={i}>
            {tag}
          </span>
        ))}
      </div>
    </section>
  );
}
