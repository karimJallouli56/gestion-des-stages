import "../App.css";
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Etudiantmenue from "../component/etudiantmenu";

const CircularProgressBar = ({ progress }) => {
  const circleRadius = 150;
  const circumference = 2 * Math.PI * circleRadius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="progress-cercle">
      <svg className="circular-progress-bar">
        <circle
          cx="200"
          cy="200"
          r={circleRadius}
          stroke="lightgrey"
          strokeWidth="10"
          fill="none"
        />
        <circle
          cx="200"
          cy="200"
          r={circleRadius}
          stroke="#333"
          strokeWidth="10"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.5s ease' }}
        />
        <text
          x="200"
          y="200"
          textAnchor="middle"
          dy=".3em"
          fontSize="20"
          fill="black"
        >
          {`${progress}%`}
        </text>
      </svg>
      <h3>tasks completed</h3>
    </div>
  );
};

const Etudiantspace2 = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    axios.get('http://localhost/api/circle.php')
      .then(response => {
        setProgress(response.data.Project_progress);
      })
      .catch(error => {
        console.error("There was an error fetching the progress data!", error);
      });
  }, []);

  return (
    <div>
      <Etudiantmenue />
      <div className="information">
        <span className="main-space">
          <h2>Project progress</h2>
          <div className="circle-container">
            <CircularProgressBar progress={progress} />
          </div>
        </span>
      </div>
    </div>
  );
};

export default Etudiantspace2;
