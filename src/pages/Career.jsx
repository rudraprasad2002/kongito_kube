import React from "react";
import CareerCard from "../components/CareerCard/CareerCard";
import CareerAbout from "../components/CareerAbout/CareerAbout";
import CareerRecommend from "../components/CareerRecommend/CareerRecommend";

const Career = () => {
  return (
    <>
      <CareerAbout />
      <CareerCard />
      <CareerRecommend/>
    </>
  );
};

export default Career;
