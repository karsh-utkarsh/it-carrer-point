import React from "react";
import "./ContactForm.css";
import useScrollReveal from "./useScrollReveal";

export default function ContactForm() {
    useScrollReveal();
  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        
        {/* Left Info Section */}
        <div className="contact-info">
          <h3 className="contact-label">Contact</h3>
          <h2 className="contact-title">Get in touch</h2>
          <p className="contact-text">
            Have questions or ready to transform your career with IT Career Point?
            Reach out to us — we’d love to hear from you.
          </p>

          <div className="contact-card">
            <span>📧</span>
            <div>
              <h4>Email us</h4>
              <p>gaurav@itcareerpoint.com</p>
            </div>
          </div>

          <div className="contact-card">
            <span>📞</span>
            <div>
              <h4>Call us</h4>
              <p>(+91) 98765-43210</p>
            </div>
          </div>

          <div className="contact-card">
            <span>📍</span>
            <div>
              <h4>Our location</h4>
              <p>Delhi, India</p>
            </div>
          </div>
        </div>

        {/* Right Form Section */}
        <form className="contact-form">
          <input type="text" name="name" placeholder="Name" required />
          <input type="email" name="email" placeholder="Email" required />
          <textarea
            name="message"
            placeholder="Message"
            rows="6"
            required
          ></textarea>
          <button type="submit" className="btn-submit">
            Submit
          </button>
        </form>

      </div>
    </section>
  );
}
