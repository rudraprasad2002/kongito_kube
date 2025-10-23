import React from "react";
import Hero from "../components/Hero/Hero";
import Stats from "../components/Stats/Stats";
import CareerCard from "../components/CareerCard/CareerCard";
import JobProgressCard from "../components/JobProgressCard/JobProgressCard";
import JobCard from "../components/JobCard/JobCard";
import CareerAbout from "../components/CareerAbout/CareerAbout";
import CareerRecommend from "../components/CareerRecommend/CareerRecommend";

const Home = () => {
  return (
    <>
      <Hero />
      <Stats />
      <CareerCard/>
      <CareerAbout/>
      <CareerRecommend/>

     
    </>
  );
};

export default Home;
