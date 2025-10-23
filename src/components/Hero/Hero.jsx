import React from "react";
import './Hero.css';

const Hero = () => {
  return (
    <section className="m-4 col-6 d-flex ">
      <div className="section m-5">
        <p className=" tag-line ">
          In today’s competitive world!
        </p>
        <h1 className="tag-line-heading">
          The Journey To <br /> A Fulfilling Career
        </h1>
        <p className="tag-line-para">
          A job career refers to the long-term professional journey of an
          individual, encompassing various roles, responsibilities, and
          experiences they undertake in their working life.
        </p>
        <div className="">
          <button className=" find-job-btn">Find Your Job</button>
          <button className="learn-more-btn"> Learn More </button>
        </div>
      </div>

      <div className="hero-right col-6">
        <div className="hero-shape"></div>

        <div className="card-top d-flex">

          <div className="">
            <img width="35" height="35" src="https://img.icons8.com/color/48/chromium.png" alt="chromium"/>
          </div>
            <div>
              <p className="">A job career of</p>
              <h4>154K</h4>
            </div>
        </div>

        <div className="card-bottom">
          <p>A job career refers to the long-term professional</p>
        </div>

        <div className="logo-card">
          <img src="https://img.icons8.com/color/48/react-native.png" alt="logo1" />
          <img src="https://img.icons8.com/color/48/artstation.png" alt="logo2" />
          <img src="https://img.icons8.com/color/48/magento.png" alt="logo3" />
        </div>

      </div>
    </section>
  );
};

export default Hero;
