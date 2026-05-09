import React from "react";
import PredictionForm from "./PredictionForm";

function Dashboard() {

  return (
    <div className="container">

      <div className="header">
        <h1>Student Performance Analysis System</h1>
        <p>
          Analyze student study habits and predict academic performance.
        </p>
      </div>

      <PredictionForm />

    </div>
  );
}

export default Dashboard;