import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const userData = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user"); // Removes session data
    navigate("/"); // Redirects specifically to the Public Homepage
  };

  return (
    <nav
      style={{
        padding: "15px 30px",
        background: "#004a99",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ margin: 0 }}>City General Hospital</h2>
      <div style={{ display: "flex", alignItems: "center" }}>
        <Link
          to="/"
          style={{
            color: "white",
            marginRight: "20px",
            textDecoration: "none",
          }}
        >
          Home
        </Link>

        {userData ? (
          <>
            <span
              style={{
                marginRight: "15px",
                fontSize: "0.85rem",
                background: "rgba(255,255,255,0.2)",
                padding: "4px 10px",
                borderRadius: "4px",
              }}
            >
              {userData.user.role.toUpperCase()}: {userData.user.name}
            </span>
            <button
              onClick={handleLogout}
              style={{
                background: "#ff4d4d",
                color: "white",
                border: "none",
                padding: "8px 15px",
                borderRadius: "4px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/login"
            style={{
              color: "white",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Staff Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
