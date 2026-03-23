import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function Auth() {
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    try {
      const url = isLogin
        ? "http://localhost:5500/api/auth/login"
        : "http://localhost:5500/api/auth/signup";

      const bodyData = isLogin
        ? { username, password }
        : { username, email, mobile, password };

      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyData),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Something went wrong");
        return;
      }

      if (isLogin) {

        // save login
        sessionStorage.setItem("token", "loggedIn");
        sessionStorage.setItem("username", username);
        sessionStorage.setItem("email", data.user.email);

        alert("Login Successful");
        window.location.href="/";

        // check if user came from quiz button
        const redirectQuiz = sessionStorage.getItem("redirectQuiz");

        if (redirectQuiz) {
          sessionStorage.removeItem("redirectQuiz");
          navigate(`/${redirectQuiz}`);
        } else {
          navigate("/");
        }

      } else {
        alert("Account Created Successfully. Please Login.");
        setIsLogin(true);
      }

    } catch {
      setError("Server error. Try again.");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <div className="auth-left">
          <h2>Turning Uncertainty</h2>
          <h1>Welcome Back To Your Journey</h1>
          <p>
            Access your personalized reports, college suggestions,
            and career roadmaps in one place.
          </p>

          <ul>
            <li>✔ Personalized Career Roadmap</li>
            <li>✔ Top College Recommendations</li>
            <li>✔ Scholarship Opportunities</li>
            <li>✔ Expert Guidance Tips</li>
          </ul>
        </div>

        <div className="auth-right">
          <div className="tabs">
            <button
              className={isLogin ? "active" : ""}
              onClick={() => {
                setIsLogin(true);
                setError("");
              }}
            >
              Login
            </button>

            <button
              className={!isLogin ? "active" : ""}
              onClick={() => {
                setIsLogin(false);
                setError("");
              }}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="form">
            <input
              type="text"
              placeholder="Username"
              value={username}
              required
              onChange={(e) => setUsername(e.target.value)}
            />

            {!isLogin && (
              <>
                <input
                  type="email"
                  placeholder="Email (@gmail.com)"
                  required
                  pattern=".+@gmail\.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <input
                  type="text"
                  placeholder="Mobile (10 digits)"
                  required
                  pattern="[0-9]{10}"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                />
              </>
            )}

            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <span
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </span>
            </div>

            {error && <p className="error">{error}</p>}

            <button type="submit" className="submit-btn">
              {isLogin ? "Sign In" : "Create Account"}
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}

export default Auth;