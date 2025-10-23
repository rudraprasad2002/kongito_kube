import React from "react";
import "./JobCard.css";
import { ArrowUpRight } from "lucide-react";

const JobCard = () => {
  return (
    <div className="job-card">
      <div className="arrow-icon">
        <ArrowUpRight className="icon" />
      </div>
    </div>
  );
};

export default JobCard;
