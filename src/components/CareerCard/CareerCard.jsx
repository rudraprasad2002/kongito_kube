import React from "react";
import "./CareerCard.css";
import { ChevronLeft, ChevronRight } from "lucide-react";

const CareerCard = () => {
  return (
    <section className="career-section">
       {/* OFFICIAL PARTNER */}

      <div className="partner">
       <span className="partner-logo">
        <ul className="partner-logo-list">
          <li>LOGOIPSUM</li>
          <li>LoGoIpSuM</li>
          <li>LoGoIpSuM</li>
          <li>LoGoIpSuM</li>
          <li>LoGoIpSuM</li>
        </ul>
       </span>
      </div>


      {/* TOP CONTENT */}
      <div className="career-header">
        <h1>Your Career Is Not Just About Making</h1>
        <p>
          A job career refers to the long-term professional journey of an individual, 
          encompassing various roles, responsibilities, and experiences they undertake 
          in their working life.
        </p>
      </div>

      {/* CATEGORY BUTTONS */}
      <div className="career-categories">
        {["Career", "News", "New Jobs", "Professional", "Branding"].map(
          (category, index) => (
            <button
              key={index}
              className={`category-btn ${index === 0 ? "active" : ""}`}
            >
              {category}
            </button>
          )
        )}
      </div>

      {/* SLIDER NAV */}
      <div className="slider-nav">
        <button className="nav-btn black">
          <ChevronLeft size={18} />
        </button>
        <button className="nav-btn purple">
          <ChevronRight size={18} />
        </button>
      </div>

      {/* SLIDER DOTS */}
      <div className="slider-dots">
        <span className="dot active"></span>
        <span className="dot"></span>
        <span className="dot"></span>
      </div>

      {/* CARD SECTION */}
      <div className="career-cards">
        {[
          {
            title: "Undertake in their working life",
            text: "A job career refers to the long-term professional journey of an individual, encompassing various roles.",
          },
          {
            title: "Professional Growth",
            text: "A job career refers to the long-term professional journey of an individual, encompassing various roles.",
          },
          {
            title: "Job Satisfaction",
            text: "A job career refers to the long-term professional journey of an individual, encompassing various roles.",
          },
        ].map((item, index) => (
          <div className="career-card" key={index}>
            <div className="card-image"></div>
            <div className="card-content">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <button className="learn-btn">Learn More</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CareerCard;
