const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
require("dotenv").config();

const seedUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    // Clear existing users to avoid duplicates
    await User.deleteMany();

    const hashedPassword = await bcrypt.hash("Hospital@123", 10);

    await User.create([
      {
        name: "Hospital Admin",
        email: "admin@hospital.com",
        password: hashedPassword,
        role: "admin",
      },
      {
        name: "Hospital Supervisor",
        email: "supervisor@hospital.com",
        password: hashedPassword,
        role: "supervisor",
      },
    ]);

    console.log("✅ Admin and Supervisor accounts created!");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedUsers();
