const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const Post = require("../models/postModel");

// Get a single post by ID
exports.getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate("postBy", "name email");

    if (!post) {
      return res.status(404).json({
        status: "fail",
        message: "Post not found",
      });
    }

    res.status(200).json({
      status: "success",
      data: { post },
    });
  } catch (err) {
    res.status(500).json({
      status: "error",
      message: err.message,
    });
  }
};

exports.getAllPosts = async (req, res) => {
    try {
      // Populate 'postBy' to fetch user details
      const posts = await Post.find().populate("postBy", "name email");
  
      res.status(200).json({
        status: "success",
        results: posts.length,
        data: { posts },
      });
    } catch (err) {
      res.status(500).json({ status: "error", message: err.message });
    }
  };

  