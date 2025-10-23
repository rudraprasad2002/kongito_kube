import React from "react";
import { ArrowUpRight, Star } from "lucide-react";

import "./Stats.css";


const Stats = () => {
  return (
    <section className="stats-section">
      {/* LEFT SIDE */}
      <div className="stats-left">
        <div className="circle-group">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="circle"></div>
          ))}
        </div>

        <div className="left-info">
          <div className="info-top">
            <Star className="star-icon" />
            <h2 className="highlight">154K</h2>
          </div>
          <p className="info-text">
            A job career refers to the long-term professional journey of an individual.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="stats-right">
        <div className="stat-card main-card">
          <div className="arrow-box orange">
            <ArrowUpRight />
          </div>
          <h2 className="fs-2 fw-bold">154K</h2>
          <p>Assistant Job</p>
        </div>

        <div className="stat-card">
          <div className="arrow-box light">
            <ArrowUpRight />
          </div>
          <h2 className="fs-2 fw-bold">20K</h2>
          <p>Free Course</p>
        </div>

        <div className="stat-card">
          <div className="arrow-box light">
            <ArrowUpRight />
          </div>
          <h2 className="fs-2 fw-bold">154K</h2>
          <p>Alumni Job</p>
        </div>
      </div>
      
    </section>
   

    
  );
};

export default Stats;
