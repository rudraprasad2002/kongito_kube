
import React from "react";
import "./CareerRecommend.css";

const CareerRecommend = () => {
  return (
    <div className="career-container">
    <div className="career-title">

      <div className="career-title-left">
        <h2>Your Career Is</h2>
        <p>A job career refers to the long-term professional journey of an individual, encom passing various roles, responsibilities, and experiences they undertake in their </p>
      </div>
      <div className="career-title-right">
        <h3>Recommended For You</h3>
        <p>A job career refers to the long-term professional journey of an individual, encom passing various roles, </p>
      </div>
    </div>
      <div className="box-container">
          <div className="left-box-1"></div>
         <div className="left-box-2"></div>
         <div>
          <div className="center-box"></div>
          <button className=" center-box-btn">Learn More</button>
         </div>
         <div>
          <div className="right-box-1"></div>
          <div className="right-box-2"></div>
         </div>
         <div className="right-textbox">
          <div className="right-textbox-1">
            <h4>Professional journey</h4>
            <p>A job career refers to the long-term professional journey of an i</p>
          </div>
          <div className="right-textbox-2">
            <h4>Professional Jobs</h4>
            <p>A job career refers to the long-term professional journey of an i</p>
          </div>
         </div>
      </div>
    </div>
  );
};

export default CareerRecommend;
