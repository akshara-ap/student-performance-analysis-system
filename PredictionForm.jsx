import React, { useState } from "react";

function PredictionForm() {

  const [formData, setFormData] = useState({
    hours_studied: "",
    attendance: "",
    sleep_hours: "",
    internet_usage: "",
    previous_score: ""
  });

  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handlePredict = async () => {

    try {

      setLoading(true);

      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          hours_studied: Number(formData.hours_studied),
          attendance: Number(formData.attendance),
          sleep_hours: Number(formData.sleep_hours),
          internet_usage: Number(formData.internet_usage),
          previous_score: Number(formData.previous_score)
        })
      });

      const data = await response.json();

      setResult(data.predicted_score);

    } catch (error) {

      console.log(error);
      alert("Prediction Failed");

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="card">

      <h2>Enter Student Details</h2>

      <input
        type="number"
        name="hours_studied"
        placeholder="📚 Hours Studied Per Day"
        value={formData.hours_studied}
        onChange={handleChange}
      />

      <input
        type="number"
        name="attendance"
        placeholder="🎓 Attendance Percentage"
        value={formData.attendance}
        onChange={handleChange}
      />

      <input
        type="number"
        name="sleep_hours"
        placeholder="😴 Sleep Hours"
        value={formData.sleep_hours}
        onChange={handleChange}
      />

      <input
        type="number"
        name="internet_usage"
        placeholder="🌐 Internet Usage Hours"
        value={formData.internet_usage}
        onChange={handleChange}
      />

      <input
        type="number"
        name="previous_score"
        placeholder="📝 Previous Exam Score"
        value={formData.previous_score}
        onChange={handleChange}
      />

      <button onClick={handlePredict}>
        {loading ? "Analyzing..." : "Analyze Performance"}
      </button>

      {result !== "" && (
        <div className="result-card">

          <h2>Predicted Score: {result}</h2>

          <div
            style={{
              width: "100%",
              height: "14px",
              background: "#cbd5e1",
              borderRadius: "10px",
              overflow: "hidden",
              marginTop: "15px",
              marginBottom: "20px"
            }}
          >
            <div
              style={{
                width: `${result}%`,
                height: "100%",
                background:
                  result >= 80
                    ? "#22c55e"
                    : result >= 50
                    ? "#facc15"
                    : "#ef4444",
                transition: "1s"
              }}
            />
          </div>

          {result >= 80 && (
            <>
              <h1 style={{ fontSize: "50px" }}>🏆</h1>

              <p className="excellent">
                Excellent Performance Predicted
              </p>

              <div className="tips">
                • Maintain consistent study habits<br />
                • Continue practicing mock tests<br />
                • Focus on advanced concepts<br />
                • Mentor other students for better learning
              </div>
            </>
          )}

          {result >= 50 && result < 80 && (
            <>
              <h1 style={{ fontSize: "50px" }}>📘</h1>

              <p className="average">
                Average Performance Detected
              </p>

              <div className="tips">
                • Increase study hours daily<br />
                • Reduce distractions and internet usage<br />
                • Revise weak subjects regularly<br />
                • Practice previous year questions
              </div>
            </>
          )}

          {result < 50 && (
            <>
              <h1 style={{ fontSize: "50px" }}>⚠️</h1>

              <p className="poor">
                Low Performance Predicted
              </p>

              <div className="tips">
                • Follow a strict study schedule<br />
                • Improve attendance percentage<br />
                • Sleep properly and avoid late-night usage<br />
                • Take guidance from teachers regularly
              </div>
            </>
          )}

        </div>
      )}

    </div>
  );
}

export default PredictionForm;