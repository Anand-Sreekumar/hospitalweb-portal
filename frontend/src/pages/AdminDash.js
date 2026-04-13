import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

const AdminDash = () => {
  const [test, setTest] = useState({
    testName: "",
    category: "",
    price: "",
    description: "",
    status: "Available",
  });
  const navigate = useNavigate();
  const userData = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!userData || userData.user.role !== "admin") {
      navigate("/login");
    }
  }, [userData, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/tests/add", test);
      alert("✅ Test submitted successfully! Awaiting Supervisor approval.");
      setTest({ testName: "", category: "", price: "", description: "" }); // Clear form
    } catch (err) {
      alert("❌ Error adding test. Please try again.");
    }
  };

  return (
    <div>
      <Navbar />
      <div
        style={{
          maxWidth: "600px",
          margin: "40px auto",
          padding: "20px",
          border: "1px solid #ddd",
          borderRadius: "8px",
        }}
      >
        <h2 style={{ color: "#004a99" }}>Admin: Create Medical Test</h2>
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "15px" }}
        >
          <input
            type="text"
            placeholder="Test Name"
            value={test.testName}
            required
            onChange={(e) => setTest({ ...test, testName: e.target.value })}
            style={{ padding: "10px" }}
          />
          <input
            type="text"
            placeholder="Category (e.g., Blood Work, X-Ray)"
            value={test.category}
            required
            onChange={(e) => setTest({ ...test, category: e.target.value })}
            style={{ padding: "10px" }}
          />
          <input
            type="number"
            placeholder="Price (₹)"
            value={test.price}
            required
            onChange={(e) => setTest({ ...test, price: e.target.value })}
            style={{ padding: "10px" }}
          />
          <textarea
            placeholder="Description"
            value={test.description}
            onChange={(e) => setTest({ ...test, description: e.target.value })}
            style={{ padding: "10px", minHeight: "100px" }}
          />
          <select
            value={test.status}
            onChange={(e) => setTest({ ...test, status: e.target.value })}
            style={{ padding: "10px" }}
          >
            <option value="Available">Available</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>
          <button
            type="submit"
            style={{
              background: "#004a99",
              color: "white",
              padding: "12px",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Submit Test
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminDash;
