const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(express.static("public"));

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/blogDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Routes
const postRoutes = require("./routes/posts");
app.use("/api/posts", postRoutes);

// Server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});