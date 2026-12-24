const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const advisorRoutes = require("./routes/advisorRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL ? process.env.CLIENT_URL.split(",").map(v => v.trim()) : (process.env.NODE_ENV === "production" ? false : true) }));
app.use(express.json({ limit: "20kb" }));
app.get("/", (req, res) => res.send("One Stop Backend is Running!"));
app.get("/api/health", (req, res) => res.json({ status: "ok", message: "One Stop API is running." }));
app.use("/api/users", userRoutes);
app.use("/api/advisor", advisorRoutes);
app.use("/api/admin", adminRoutes);
app.use((req, res) => res.status(404).json({ message: "API route not found." }));
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ message: "Unexpected server error." });
});

const PORT = process.env.PORT || 5000;
connectDB().then(() => app.listen(PORT, () => console.log(`One Stop API listening on port ${PORT}`)));
