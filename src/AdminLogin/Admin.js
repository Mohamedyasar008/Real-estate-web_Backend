import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import { User } from "./Model/User.js"; // adjust path

dotenv.config();

const createAdmin = async () => {
  await mongoose.connect(process.env.MONGO_URI, {});

  const existingAdmin = await User.findOne({ email: "gcadmin@gmail.com" });
  if (existingAdmin) {
    console.log("Admin already exists");
    process.exit(0);
  }

  const hashedPassword = await bcrypt.hash("GCAdminPassword123", 10);

  const admin = new User({
    username: "GC Admin",
    email: "gcadmin@gmail.com",
    password: "GC ADMINPASSOWORD",
    role: "admin",
  });

  await admin.save();
  console.log("Admin created successfully");
  process.exit(0);
};

createAdmin();
