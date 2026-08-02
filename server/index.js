const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const questionRoutes = require("./routes/questionRoutes");
const subjectRoutes = require("./routes/subjectRoutes");
const topicRoutes = require("./routes/topicRoutes");
const examRoutes = require("./routes/examRoutes");
const parentRoutes = require("./routes/parentRoutes");
const teacherRoutes = require("./routes/teacherRoutes");
const studentRoutes = require("./routes/studentsRoutes");
const superAdminAuthRoutes = require("./routes/superAdminAuthRoutes");
const schoolRoutes = require("./routes/schoolRoutes");
const superAdminRoutes = require("./routes/superAdminRoutes");
const superAdminStatsRoutes = require("./routes/superAdminStatsRoutes");
const schoolAdminRoutes = require("./routes/schoolAdminRoutes");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`Incoming: ${req.method} ${req.originalUrl}`);
  next();
});

app.use("/api/auth", authRoutes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/questions", questionRoutes);
app.use("/api/exam", examRoutes);
app.use("/api/topics", topicRoutes);
app.use("/api/parent", parentRoutes);
app.use("/api/student", studentRoutes);
app.use("/api/teacher", teacherRoutes);
app.use("/api/super-admin", superAdminRoutes);
app.use("/api/super-admin/schools", schoolRoutes);
app.use("/api/super-admin/auth", superAdminAuthRoutes);
app.use("/api/super-admin/stats", superAdminStatsRoutes);
app.use("/api/school-admin", schoolAdminRoutes);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
