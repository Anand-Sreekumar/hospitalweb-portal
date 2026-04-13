import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

const SupervisorDash = () => {
  const [tests, setTests] = useState([]);
  const navigate = useNavigate();
  const userData = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!userData || userData.user.role !== "supervisor") {
      navigate("/login");
    } else {
      fetchPendingTests();
    }
  }, [userData, navigate]);

  const fetchPendingTests = async () => {
    try {
      const { data } = await API.get("/tests/all");
      setTests(data.filter((t) => t.approvalStatus === "pending"));
    } catch (err) {
      console.error("Error fetching tests");
    }
  };

  const handleAction = async (id, status) => {
    try {
      await API.put(`/tests/update-status/${id}`, { status });
      setTests(tests.filter((t) => t._id !== id));
      alert(`Test ${status === "approved" ? "Approved" : "Rejected"}!`);
    } catch (err) {
      alert("Error updating status");
    }
  };

  return (
    <div>
      <Navbar />
      <div style={{ padding: "40px", maxWidth: "800px", margin: "auto" }}>
        <h2
          style={{ borderBottom: "2px solid #004a99", paddingBottom: "10px" }}
        >
          Supervisor: Pending Approvals
        </h2>
        {tests.length === 0 ? (
          <p>No tests currently awaiting approval.</p>
        ) : (
          tests.map((test) => (
            <div
              key={test._id}
              style={{
                border: "1px solid #ddd",
                padding: "20px",
                margin: "15px 0",
                borderRadius: "8px",
                background: "#f9f9f9",
              }}
            >
              <h3>{test.testName}</h3>
              <p>
                <strong>Category:</strong> {test.category}
              </p>
              <p>
                <strong>Price:</strong> ₹{test.price}
              </p>
              <div style={{ marginTop: "10px" }}>
                <button
                  onClick={() => handleAction(test._id, "approved")}
                  style={{
                    background: "#2e7d32",
                    color: "white",
                    border: "none",
                    padding: "8px 20px",
                    borderRadius: "4px",
                    cursor: "pointer",
                    marginRight: "10px",
                  }}
                >
                  Approve
                </button>
                <button
                  onClick={() => handleAction(test._id, "rejected")}
                  style={{
                    background: "#d32f2f",
                    color: "white",
                    border: "none",
                    padding: "8px 20px",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  Reject
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SupervisorDash;
