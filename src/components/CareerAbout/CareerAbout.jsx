import React from "react";
import "./CareerAbout.css";

const CareerAbout = () => {
  return (
    <section className="career-about">
      {/* LEFT SIDE */}
      <div className="career-left">
        <h1>
          Your Career Is  Not Just About Making
        </h1>
        <p>
          A job career refers to the long-term professional journey of an individual,
          encompassing various roles, responsibilities, and experiences they
          undertake in their working life.
        </p>
      </div>

      {/* CENTER IMAGE */}
      <div className="career-center">
        <div className="career-main-image"></div>

        {/* BOTTOM THREE BOXES */}
        <div className="career-box-row">
          <div className="career-box"></div>
          <div className="career-box"></div>
          <div className="career-box"></div>
        </div>
      </div>

      {/* RIGHT SIDE INFO */}
      <div className="career-right">
        <div className="info-item top">
          <h4>Many people spend their lives</h4>
          <p>
            A job career refers to the long-term professional journey of an individual,
            encompassing various roles, responsibilities, and experiences
          </p>
          <div className="arrow arrow1"></div>
        </div>

        <div className="info-item bottom">
          <h4>Your career is not just about making</h4>
          <p>
            A job career refers to the long-term professional journey of an individual,
            encompassing various roles, responsibilities, and experiences
          </p>
          <div className="arrow arrow2"></div>
        </div>
      </div>
    </section>
  );
};

export default CareerAbout;
