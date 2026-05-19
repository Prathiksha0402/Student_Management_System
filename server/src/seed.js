import "dotenv/config";
import mongoose from "mongoose";
import User from "./models/User.js";
import Course from "./models/Course.js";
import Announcement from "./models/Announcement.js";
import { connectDB } from "./config/db.js";

const seed = async () => {
  await connectDB();

  await User.deleteMany({ email: { $in: ["super@gradmaze.com", "admin@gradmaze.com", "trainer@gradmaze.com", "student@gradmaze.com"] } });

  const users = await User.create([
    { name: "Super Admin", email: "super@gradmaze.com", password: "admin123", role: "super_admin" },
    { name: "Admin User", email: "admin@gradmaze.com", password: "admin123", role: "admin" },
    { name: "Priya Trainer", email: "trainer@gradmaze.com", password: "admin123", role: "trainer" },
    { name: "Rahul Student", email: "student@gradmaze.com", password: "admin123", role: "student" },
  ]);

  const courseCount = await Course.countDocuments();
  if (courseCount === 0) {
    await Course.create([
      {
        name: "MERN Stack Development",
        category: "Web Development",
        description: "Full stack JavaScript bootcamp",
        duration: "6 months",
        totalFee: 45000,
        assignedTrainer: users[2]._id,
        status: "active",
      },
      {
        name: "Python & Data Science",
        category: "Data Science",
        description: "Python, ML basics, analytics",
        duration: "4 months",
        totalFee: 35000,
        status: "active",
      },
    ]);
  }

  if ((await Announcement.countDocuments()) === 0) {
    await Announcement.insertMany([
      {
        title: "Fee due reminder — June installment",
        message: "Please clear pending fees before 1 June 2026 to avoid late charges.",
        category: "fees",
        targetRoles: ["student"],
        isPinned: true,
      },
      {
        title: "Republic Day — Institute closed",
        message: "Campus will remain closed on 26 Jan. Regular batches resume 27 Jan.",
        category: "holiday",
        targetRoles: ["all"],
      },
      {
        title: "Mock interview schedule published",
        message: "Check Timetable and Exams sections for your batch slot.",
        category: "exam",
        targetRoles: ["student"],
      },
      {
        title: "Minimum 75% attendance required",
        message: "Students below 75% attendance must meet the trainer this week.",
        category: "attendance",
        targetRoles: ["student"],
      },
    ]);
  }

  console.log("Seed complete. Login credentials:");
  console.log("  super@gradmaze.com / admin123 (Super Admin)");
  console.log("  admin@gradmaze.com / admin123 (Admin)");
  console.log("  trainer@gradmaze.com / admin123 (Trainer)");
  console.log("  student@gradmaze.com / admin123 (Student)");
  process.exit(0);
};

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
