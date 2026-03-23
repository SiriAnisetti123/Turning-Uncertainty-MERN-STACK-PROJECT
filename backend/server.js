const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const path = require("path");

/* Load ENV variables */
dotenv.config({ path: __dirname + "/.env" });

const app = express();

/* Middleware */
app.use(cors());
app.use(express.json());

/* ================= MongoDB Connection ================= */

mongoose.connect(process.env.MONGO_URI,{
  useNewUrlParser:true,
  useUnifiedTopology:true
})
.then(()=>{
  console.log("MongoDB Connected Successfully");
})
.catch((err)=>{
  console.error("MongoDB Connection Error:", err.message);
  process.exit(1);
});

/* ================= API TEST ROUTE ================= */

app.get("/api",(req,res)=>{
  res.json({message:"API is working"});
});

/* ================= API ROUTES ================= */

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/students", require("./routes/studentRoutes"));
app.use("/api/quiz", require("./routes/quizRoutes"));
app.use("/api/colleges", require("./routes/collegeRoutes"));
app.use("/api/scholarships", require("./routes/scholarshipRoutes"));
app.use("/api/reports", require("./routes/reportRoutes"));

/* ================= SERVE REACT BUILD ================= */

const buildPath = path.join(__dirname,"../frontend/build");

app.use(express.static(buildPath));

app.get("*",(req,res)=>{
  res.sendFile(path.join(buildPath,"index.html"));
});

/* ================= SERVER ================= */

const PORT = process.env.PORT || 5500;

app.listen(PORT,()=>{
  console.log(`Server running on http://localhost:${PORT}`);
});