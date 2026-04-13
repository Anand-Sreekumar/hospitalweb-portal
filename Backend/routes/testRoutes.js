const express = require("express");
const router = express.Router();
const TestDetail = require("../models/TestDetail");

// 1. Get all tests (Public/Supervisor)
router.get("/all", async (req, res) => {
  try {
    const tests = await TestDetail.find();
    res.json(tests);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Create a test (Admin only)
router.post("/add", async (req, res) => {
  try {
    const newTest = new TestDetail(req.body);
    await newTest.save();
    res.json({ message: "Test created successfully!", newTest });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. Update Status (Supervisor only)
router.put("/update-status/:id", async (req, res) => {
  try {
    const updatedTest = await TestDetail.findByIdAndUpdate(
      req.params.id,
      { approvalStatus: req.body.status },
      { new: true },
    );
    res.json(updatedTest);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
