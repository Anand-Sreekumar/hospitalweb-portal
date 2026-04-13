import React, { useState, useEffect } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Force clear inputs whenever the login page is visited
  useEffect(() => {
    setEmail("");
    setPassword("");
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await API.post("/auth/login", { email, password });
      localStorage.setItem("user", JSON.stringify(data));

      if (data.user.role === "admin") navigate("/admin");
      else navigate("/supervisor");
    } catch (err) {
      alert("Unauthorized Access: Please check your credentials.");
      // Optional: Clear password on failed attempt
      setPassword("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ backgroundColor: "#f0f2f5", minHeight: "100vh" }}>
      <Navbar />
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "calc(100vh - 80px)",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "400px",
            background: "white",
            padding: "40px",
            borderRadius: "12px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
            textAlign: "center",
          }}
        >
          <div style={{ marginBottom: "30px" }}>
            <h2 style={{ color: "#1a202c", marginBottom: "8px" }}>
              Staff Portal
            </h2>
            <p style={{ color: "#718096", fontSize: "0.9rem" }}>
              Secure Login for Hospital Management
            </p>
          </div>

          {/* Added autoComplete="off" to the form */}
          <form
            onSubmit={handleLogin}
            autoComplete="off"
            style={{ display: "flex", flexDirection: "column", gap: "20px" }}
          >
            <div style={{ textAlign: "left" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "0.85rem",
                  fontWeight: "bold",
                  color: "#4a5568",
                }}
              >
                Email Address
              </label>
              <input
                type="email"
                value={email} // Controlled input
                placeholder="name@hospital.com"
                required
                autoComplete="new-password" // Prevents most browser autofills
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px",
                  borderRadius: "6px",
                  border: "1px solid #cbd5e0",
                  boxSizing: "border-box",
                  fontSize: "1rem",
                }}
              />
            </div>

            <div style={{ textAlign: "left" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "0.85rem",
                  fontWeight: "bold",
                  color: "#4a5568",
                }}
              >
                Password
              </label>
              <input
                type="password"
                value={password} // Controlled input
                placeholder="••••••••"
                required
                autoComplete="new-password" // Prevents most browser autofills
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px",
                  borderRadius: "6px",
                  border: "1px solid #cbd5e0",
                  boxSizing: "border-box",
                  fontSize: "1rem",
                }}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                background: "#004a99",
                color: "white",
                padding: "14px",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "1rem",
                fontWeight: "bold",
                marginTop: "10px",
              }}
            >
              {loading ? "Authenticating..." : "Sign In"}
            </button>
          </form>

          <div
            style={{ marginTop: "25px", fontSize: "0.8rem", color: "#a0aec0" }}
          >
            <p>Authorized Personnel Only.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
