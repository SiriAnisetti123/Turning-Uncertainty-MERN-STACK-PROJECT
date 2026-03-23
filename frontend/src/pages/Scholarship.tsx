import React, { useState } from "react";

function Scholarship() {
  const [marks, setMarks] = useState("");
  const [age, setAge] = useState("");
  const [stream, setStream] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [message, setMessage] = useState("");

  const handleCheck = () => {
    const score = Number(marks);
    const userAge = Number(age);

    if (!score || !userAge || !stream) {
      setMessage("Please fill all fields ❗");
      setResults([]);
      return;
    }

    let scholarships: any[] = [];

    /* AFTER 10TH SCHOLARSHIPS */

    if (stream === "10th") {

      if (score >= 90) {
        scholarships.push({
          name: "National Means Cum Merit Scholarship",
          amount: "₹12,000 / year",
          eligibility: "90%+ in 10th",
          website: "https://scholarships.gov.in",
        });
      }

      if (score >= 80) {
        scholarships.push({
          name: "Pre-Matric Scholarship",
          amount: "₹10,000 / year",
          eligibility: "80%+ in 10th",
          website: "https://scholarships.gov.in",
        });
      }

      if (score >= 70) {
        scholarships.push({
          name: "CBSE Single Girl Child Scholarship",
          amount: "₹15,000 / year",
          eligibility: "70%+ in 10th",
          website: "https://cbse.gov.in",
        });
      }

    }

    /* AFTER 12TH SCHOLARSHIPS */

    if (stream === "12th") {

      if (score >= 90) {
        scholarships.push({
          name: "INSPIRE Scholarship",
          amount: "₹80,000 / year",
          eligibility: "90%+ in 12th",
          website: "https://online-inspire.gov.in",
        });
      }

      if (score >= 85) {
        scholarships.push({
          name: "KVPY Fellowship",
          amount: "₹5,000 / month",
          eligibility: "85%+ in 12th",
          website: "https://kvpy.iisc.ac.in",
        });
      }

      if (score >= 75) {
        scholarships.push({
          name: "Post Matric Scholarship",
          amount: "Varies",
          eligibility: "75%+ in 12th",
          website: "https://scholarships.gov.in",
        });
      }

      if (userAge <= 20 && score >= 60) {
        scholarships.push({
          name: "HDFC Educational Crisis Scholarship",
          amount: "₹75,000",
          eligibility: "Age below 20 & 60%+",
          website: "https://www.hdfcbank.com",
        });
      }

    }

    if (scholarships.length === 0) {
      setMessage("No scholarships available based on your details ❌");
    } else {
      setMessage("");
    }

    setResults(scholarships);
  };

  return (
    <div style={styles.page}>
      <div style={styles.glassCard}>

        <h1 style={styles.heading}>💰 Scholarship Finder</h1>

        <div style={styles.formRow}>
          <input
            type="number"
            placeholder="Enter Marks (%)"
            value={marks}
            onChange={(e) => setMarks(e.target.value)}
            style={styles.input}
          />

          <input
            type="number"
            placeholder="Enter Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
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

        <button style={styles.button} onClick={handleCheck}>
          Check Scholarships
        </button>

        {message && <p style={styles.message}>{message}</p>}

        <div style={styles.resultGrid}>
          {results.map((item, index) => (
            <div key={index} style={styles.scholarshipCard}>
              <div>
                <h3 style={{ marginBottom: "8px" }}>{item.name}</h3>
                <p style={{ opacity: 0.8 }}>{item.eligibility}</p>

                <p style={{ marginTop: "6px", fontSize: "14px" }}>
                  You are eligible for this scholarship ✔
                </p>
              </div>

              <div style={{ textAlign: "right" }}>
                <p style={{ fontWeight: "bold", marginBottom: "10px" }}>
                  {item.amount}
                </p>

                <a
                  href={item.website}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button style={styles.applyBtn}>
                    Apply Now
                  </button>
                </a>

              </div>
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
    background:
      "linear-gradient(135deg,#011855,#011855,#011855)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px",
  },

  glassCard: {
    width: "1000px",
    padding: "50px",
    borderRadius: "25px",
    background: "rgba(255,255,255,0.12)",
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
    background: "#15a0bc",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "16px",
  },

  message: {
    marginTop: "20px",
    color: "#ffdddd",
  },

  resultGrid: {
    marginTop: "50px",
    display: "grid",
    gap: "25px",
  },

  scholarshipCard: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "rgba(255,255,255,0.15)",
    padding: "25px",
    borderRadius: "18px",
    backdropFilter: "blur(12px)",
    border: "1px solid rgba(255,255,255,0.2)",
  },

  applyBtn: {
    padding: "10px 20px",
    background: "#22c55e",
    border: "none",
    color: "white",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default Scholarship;