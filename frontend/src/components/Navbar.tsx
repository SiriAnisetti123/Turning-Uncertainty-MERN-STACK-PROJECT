import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {

  const navigate = useNavigate();
  const isLoggedIn = !!sessionStorage.getItem("token");

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("username");
    navigate("/");
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.logo}>
      🎯🎯Turning Uncertainty 
      </div>

      <div style={styles.links}>
        <Link style={styles.link} to="/">Home</Link>

        {!isLoggedIn ? (
          <Link style={styles.link} to="/auth">
            Login / Sign Up
          </Link>
        ) : (
          <>
            <Link style={styles.link} to="/dashboard">
              Dashboard
            </Link>

            <span
              style={{ ...styles.link, cursor: "pointer" }}
              onClick={handleLogout}
            >
              Logout
            </span>
          </>
        )}
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "25px 50px",
    background: "linear-gradient(90deg, #004aad, #1e63ff)",
      fontSize: "150px",
    color: "white",
  },
  logo: {
    fontSize: "30px",
    fontWeight: "700",
  },
  links: {
    display: "flex",
    gap: "25px",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "18px",
    fontWeight: "500",
  },
};

export default Navbar;