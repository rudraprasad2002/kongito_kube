import React from "react";
import "./JobProgressCard.css";

const JobProgressCard = () => {
  const jobs = [
    { title: "Job New Counter", desc: "A job career refers to the long-term professional", percent: 90, color: "#8b5cf6" },
    { title: "Job Networking", desc: "A job career refers to the long-term professional", percent: 60, color: "#f59e0b" },
    { title: "Job Data Entry", desc: "A job career refers to the long-term professional", percent: 95, color: "#8b5cf6" },
    { title: "Job Marketing and Sales", desc: "A job career refers to the long-term professional", percent: 25, color: "#f59e0b" },
  ];

  return (
    <div className="job-progress-card">
      {jobs.map((job, index) => (
        <div className="job-item" key={index}>
          <h3 className="job-title">{job.title}</h3>
          <p className="job-desc">{job.desc}</p>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${job.percent}%`, backgroundColor: job.color }}
            ></div>
          </div>
          <p className="job-percent">{job.percent}%</p>
        </div>
      ))}
    </div>
  );
};

export default JobProgressCard;
