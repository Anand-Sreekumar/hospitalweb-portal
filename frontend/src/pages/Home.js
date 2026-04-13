import React, { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

const Home = () => {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTests = async () => {
      try {
        const { data } = await API.get("/tests/all");
        // Only show tests that have been APPROVED by the Supervisor
        const approvedTests = data.filter(
          (t) => t.approvalStatus === "approved",
        );
        setTests(approvedTests);
      } catch (err) {
        console.error("Error fetching tests:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTests();
  }, []);

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f4f7f6",
        minHeight: "100vh",
      }}
    >
      <Navbar />

      {/* 1. Hero Banner Section */}
      <div
        style={{
          height: "400px",
          background:
            'linear-gradient(rgba(0, 74, 153, 0.7), rgba(0, 74, 153, 0.7)), url("https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "white",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "0 20px",
        }}
      >
        <h1 style={{ fontSize: "3rem", marginBottom: "10px" }}>
          City General Hospital
        </h1>
        <p style={{ fontSize: "1.2rem", maxWidth: "600px" }}>
          Providing world-class healthcare with advanced medical technology and
          compassionate care.
        </p>
      </div>

      {/* 2. Medical Tests Section */}
      <div style={{ padding: "50px 20px", maxWidth: "1100px", margin: "auto" }}>
        <h2
          style={{
            textAlign: "center",
            color: "#004a99",
            marginBottom: "40px",
            fontSize: "2rem",
          }}
        >
          Our Medical Services & Tests
        </h2>

        {loading ? (
          <p style={{ textAlign: "center" }}>Loading available tests...</p>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "25px",
            }}
          >
            {tests.length > 0 ? (
              tests.map((test) => (
                <div
                  key={test._id}
                  style={{
                    background: "white",
                    padding: "25px",
                    borderRadius: "12px",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
                    transition: "transform 0.2s",
                    position: "relative",
                    borderTop: "5px solid #004a99",
                  }}
                >
                  {/* Status Badge */}
                  <span
                    style={{
                      position: "absolute",
                      top: "15px",
                      right: "15px",
                      backgroundColor:
                        test.status === "Available" ? "#e8f5e9" : "#ffebee",
                      color:
                        test.status === "Available" ? "#2e7d32" : "#d32f2f",
                      padding: "5px 10px",
                      borderRadius: "20px",
                      fontSize: "0.8rem",
                      fontWeight: "bold",
                      textTransform: "uppercase",
                    }}
                  >
                    {test.status || "Available"}
                  </span>

                  <h3 style={{ color: "#333", marginTop: "10px" }}>
                    {test.testName}
                  </h3>
                  <p style={{ color: "#666", fontSize: "0.9rem" }}>
                    <strong>Category:</strong> {test.category}
                  </p>
                  <p
                    style={{
                      color: "#777",
                      lineHeight: "1.5",
                      height: "60px",
                      overflow: "hidden",
                    }}
                  >
                    {test.description ||
                      "Professional medical diagnostic service."}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginTop: "20px",
                      paddingTop: "15px",
                      borderTop: "1px solid #eee",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "1.4rem",
                        fontWeight: "bold",
                        color: "#d32f2f",
                      }}
                    >
                      ₹{test.price}
                    </span>
                    <button
                      style={{
                        background:
                          test.status === "Available" ? "#004a99" : "#ccc",
                        color: "white",
                        border: "none",
                        padding: "8px 15px",
                        borderRadius: "5px",
                        cursor:
                          test.status === "Available"
                            ? "pointer"
                            : "not-allowed",
                      }}
                      disabled={test.status !== "Available"}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div
                style={{
                  textAlign: "center",
                  gridColumn: "1 / -1",
                  padding: "40px",
                  background: "white",
                  borderRadius: "10px",
                }}
              >
                <p style={{ color: "#888" }}>
                  Currently, no medical tests are listed. Please check back
                  later.
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 3. Simple Footer */}
      <footer
        style={{
          textAlign: "center",
          padding: "30px",
          background: "#333",
          color: "white",
          marginTop: "50px",
        }}
      >
        <p>&copy; 2026 City General Hospital Portal. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
