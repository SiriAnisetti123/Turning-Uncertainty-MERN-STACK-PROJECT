import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  const handleAfter10 = () => {

    const token = sessionStorage.getItem("token");

    if (!token) {

      sessionStorage.setItem("redirectPage", "after10");
      navigate("/auth");

    } else {

      navigate("/after10");

    }

  };

  const handleAfter12 = () => {

    const token = sessionStorage.getItem("token");

    if (!token) {

      sessionStorage.setItem("redirectPage", "after12streams");
      navigate("/auth");

    } else {

      navigate("/after12streams");

    }

  };

  return (

    <div>

      {/* HERO SECTION */}

      <section
        style={{
          padding: "60px 20px 30px 20px",
          textAlign: "center"
        }}
      >

        <h1 style={{ fontSize: "50px", fontWeight: "bold", marginBottom: "10px" }}>
          Navigate Your <span style={{ color: "#2d6cdf" }}>Future</span>
        </h1>

        <p style={{ fontSize: "18px", color: "#555" }}>
          Stop guessing and start planning. Our AI-powered career guidance platform
          helps you choose the right path after 10th and 12th grade.
        </p>

      </section>


      {/* CARDS SECTION */}

      <section
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "50px",
          flexWrap: "wrap",
          padding: "60px 20px"
        }}
      >

        {/* AFTER 10TH CARD */}

        <div
          style={{
            width: "420px",
            padding: "50px",
            borderRadius: "20px",
            background: "linear-gradient(to right, #1e3c72, #2a5298)",
            color: "white",
            textAlign: "center",
            boxShadow: "0 15px 30px rgba(0,0,0,0.2)"
          }}
        >

          <h2 style={{ fontSize: "28px" }}>After 10th</h2>

          <p style={{ marginTop: "15px", fontSize: "16px" }}>
            Explore different academic streams like MPC, BiPC, Commerce,
            Arts and understand which one suits you best.
          </p>

          <button
            onClick={handleAfter10}
            style={{
              marginTop: "30px",
              padding: "12px 30px",
              borderRadius: "10px",
              border: "none",
              backgroundColor: "white",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "15px"
            }}
          >

            Explore Streams →

          </button>

        </div>


        {/* AFTER 12TH CARD */}

        <div
          style={{
            width: "420px",
            padding: "50px",
            borderRadius: "20px",
            background: "linear-gradient(to right, #1e3c72, #2a5298)",
            color: "white",
            textAlign: "center",
            boxShadow: "0 15px 30px rgba(0,0,0,0.2)"
          }}
        >

          <h2 style={{ fontSize: "28px" }}>After 12th</h2>

          <p style={{ marginTop: "15px", fontSize: "16px" }}>
            Predict your career direction, explore colleges,
            scholarships and roadmap opportunities.
          </p>

          <button
            onClick={handleAfter12}
            style={{
              marginTop: "30px",
              padding: "12px 30px",
              borderRadius: "10px",
              border: "none",
              backgroundColor: "white",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "15px"
            }}
          >

             Career Guidance  →

          </button>

        </div>

      </section>


      {/* INFORMATION SECTION */}

      <section
        style={{
          backgroundColor: "#ffffff",
          padding: "100px 20px",
          textAlign: "center"
        }}
      >

        <h2 style={{ fontSize: "32px", marginBottom: "20px" }}>
          Empowering Students for Better Career Decisions
        </h2>

        <p
          style={{
            maxWidth: "800px",
            margin: "0 auto",
            fontSize: "17px",
            color: "#666"
          }}
        >
          Turning Uncertainty helps students explore their interests,
          identify the right academic stream, predict college opportunities,
          and build a clear career roadmap with structured guidance.
        </p>

      </section>


      {/* FOOTER */}

      <div
        style={{
          backgroundColor: "#1e3c72",
          color: "white",
          textAlign: "center",
          padding: "25px"
        }}
      >

        Turning Uncertainty © 2026 All Rights Reserved

      </div>

    </div>

  );

}

export default Home;