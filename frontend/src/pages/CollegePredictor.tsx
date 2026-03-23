import React, { useState } from "react";

function CollegePredictor() {
  const [marks, setMarks] = useState("");
  const [locality, setLocality] = useState("");
  const [stream, setStream] = useState("");
  const [colleges, setColleges] = useState<any[]>([]);
  const [error, setError] = useState("");

  const handlePredict = () => {
    if (!marks || !locality || !stream) {
      setError("Please fill all fields.");
      setColleges([]);
      return;
    }

    setError("");

    const score = Number(marks);
    let result: any[] = [];

    /* AFTER 10TH → INTERMEDIATE COLLEGES */

    if (stream === "10th") {
      if (score >= 90) {
        result = [
          { name: "Sri Chaitanya Junior College", type: "Top Intermediate College", min: "90%+" },
          { name: "Narayana Junior College", type: "Top Intermediate College", min: "90%+" },
          { name: "FIITJEE Junior College", type: "Top Intermediate College", min: "88%+" },
          { name: "NRI Junior College", type: "Top Intermediate College", min: "88%+" },
          { name: "Vignan Junior College", type: "Top Intermediate College", min: "85%+" },
        ];
      } else if (score >= 75) {
        result = [
          { name: "Sri Gayatri Junior College", type: "Good Intermediate College", min: "75%+" },
          { name: "Aditya Junior College", type: "Good Intermediate College", min: "72%+" },
          { name: "Chaitanya Bharathi Junior College", type: "Good Intermediate College", min: "70%+" },
          { name: "Narayana Foundation College", type: "Good Intermediate College", min: "70%+" },
          { name: "Vikas Junior College", type: "Good Intermediate College", min: "68%+" },
        ];
      } else {
        result = [
          { name: `${locality} Junior College`, type: "Local Intermediate College", min: "60%+" },
          { name: `${locality} MPC Junior College`, type: "Local Intermediate College", min: "55%+" },
          { name: `${locality} BiPC Junior College`, type: "Local Intermediate College", min: "55%+" },
          { name: `${locality} Commerce Junior College`, type: "Local Intermediate College", min: "50%+" },
          { name: `${locality} Arts Junior College`, type: "Local Intermediate College", min: "50%+" },
        ];
      }
    }

    /* AFTER 12TH → UNIVERSITIES / DEGREE / ENGINEERING */

    if (stream === "12th") {
      if (score >= 90) {
        result = [
          { name: "IIT Bombay", type: "Top Engineering University", min: "95%+" },
          { name: "BITS Pilani", type: "Top Engineering University", min: "90%+" },
          { name: "NIT Trichy", type: "Top Engineering University", min: "90%+" },
          { name: "VIT Vellore", type: "Top Private University", min: "88%+" },
          { name: "SRM University", type: "Top Private University", min: "85%+" },
        ];
      } else if (score >= 75) {
        result = [
          { name: "KL University", type: "Good Engineering University", min: "75%+" },
          { name: "Amity University", type: "Good Private University", min: "72%+" },
          { name: "GITAM University", type: "Good Private University", min: "70%+" },
          { name: "LPU", type: "Good Private University", min: "70%+" },
          { name: "Vel Tech University", type: "Good Engineering University", min: "68%+" },
        ];
      } else {
        result = [
          { name: `${locality} Engineering College`, type: "Local Engineering College", min: "60%+" },
          { name: `${locality} Degree College`, type: "Local Degree College", min: "60%+" },
          { name: `${locality} B.Sc College`, type: "Local Science College", min: "55%+" },
          { name: `${locality} Commerce College`, type: "Local Commerce College", min: "50%+" },
          { name: `${locality} Arts College`, type: "Local Arts College", min: "50%+" },
        ];
      }
    }

    setColleges(result);
  };

  return (
    <div style={styles.page}>
      <div style={styles.glassCard}>

        <h1 style={styles.heading}>🎓 College Predictor</h1>

        <div style={styles.formRow}>
          <input
            type="number"
            placeholder="Enter Marks (%)"
            value={marks}
            onChange={(e) => setMarks(e.target.value)}
            style={styles.input}
          />

          <input
            type="text"
            placeholder="Enter Your Locality"
            value={locality}
            onChange={(e) => setLocality(e.target.value)}
            style={styles.input}
          />

          <select
            value={stream}
            onChange={(e) => setStream(e.target.value)}
            style={styles.input}
          >
            <option value="">Select Current Stream</option>
            <option value="10th">After 10th</option>
            <option value="12th">After 12th</option>
          </select>
        </div>

        <button style={styles.button} onClick={handlePredict}>
          Predict Colleges 
        </button>

        {error && <p style={styles.error}>{error}</p>}

        <div style={styles.resultGrid}>
          {colleges.map((college, index) => (
            <div key={index} style={styles.collegeCard}>
              <h3 style={{ marginBottom: "10px" }}>{college.name}</h3>
              <p style={{ opacity: 0.8 }}>{college.type}</p>
              <p style={{ marginTop: "10px", fontWeight: "bold" }}>
                Minimum: {college.min}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

const styles: any = {
  page: {
    minHeight: "100vh",
    background:"linear-gradient(135deg,#011855,#011855,#011855)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px",
  },

  glassCard: {
    width: "1100px",
    padding: "50px",
    borderRadius: "25px",
    background: "rgba(255, 255, 255, 0.13)",
    backdropFilter: "blur(20px)",
    boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
    textAlign: "center",
    color: "white",
  },

  heading: {
    fontSize: "38px",
    marginBottom: "40px",
  },

  formRow: {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    flexWrap: "wrap",
    marginBottom: "25px",
  },

  input: {
    padding: "14px",
    borderRadius: "12px",
    border: "none",
    width: "260px",
    outline: "none",
    background: "rgba(255,255,255,0.9)",
  },

  button: {
    padding: "14px 35px",
    borderRadius: "12px",
    border: "none",
    background: "#2db2c1",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "16px",
    marginTop: "10px",
  },

  error: {
    color: "#ffdddd",
    marginTop: "15px",
  },

  resultGrid: {
    marginTop: "50px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "25px",
  },

  collegeCard: {
    background: "rgba(255,255,255,0.15)",
    padding: "25px",
    borderRadius: "18px",
    backdropFilter: "blur(12px)",
    border: "1px solid rgba(255,255,255,0.2)",
  },
};

export default CollegePredictor;