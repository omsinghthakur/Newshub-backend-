const express = require("express");
const authRoutes = require("./routes/authRoutes");
const postRoutes=require("./routes/postRoutes")
const app = express();
app.use(express.json());

// Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/posts",postRoutes);

module.exports = app;
