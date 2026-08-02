require("dotenv").config();
const mongoose = require("mongoose");
const SuperAdmin = require("../models/SuperAdmin");

console.log("MONGO_URI:", process.env.MONGO_URI);
mongoose.connect(process.env.MONGO_URI);

async function seedSuperAdmin() {
  const exists = await SuperAdmin.findOne({
    email: "superadmin@yourapp.com",
  });

  if (exists) {
    console.log("Super Admin already exists");
    process.exit();
  }

  await SuperAdmin.create( {
        fullName: "Backup Admin",
        email: "backup@proedge.com",
        password: "BackupPassword123#",
    });

  console.log("Super Admin created successfully");
  process.exit();
}

seedSuperAdmin();
