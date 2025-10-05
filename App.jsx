import React from "react";
import "./App.css";
import Section1 from "./section1";
import DigitalAgency from "./DigitalAgency";
import WhyChooseUs from "./WhyChooseUs";
import FAQ from "./FAQ";
import Headline from "./Headline";
import Footer from "./Footer";
import ContactForm from "./ContactForm";
import useScrollReveal from "./useScrollReveal";


function App() {
  useScrollReveal();
  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">IT CAREER POINT</div>
        <ul className="nav-links">
          <li>About</li>
          <li>Notes</li>
          <li>Subjects</li>
          <li>Fees</li>
        </ul>
        <button className="login-btn">Login</button>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div>
          <h1>Inspire, Teach, Grow</h1>
        </div>


      </section>
      <DigitalAgency />
     

      <Section1 />
      
     <WhyChooseUs />
     <Headline />
     <FAQ />
     <ContactForm />
     <Footer />
    </div>
    
  );
}
export default App;
