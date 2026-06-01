const express = require("express");
const router = express.Router();
const Post = require("../models/Post");

// CREATE
router.post("/", async (req, res) => {
    const newPost = new Post(req.body);
    const saved = await newPost.save();
    res.json(saved);
});

// READ
router.get("/", async (req, res) => {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
});

// DELETE
router.delete("/:id", async (req, res) => {
    await Post.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
});

module.exports = router;