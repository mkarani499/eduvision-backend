// routes/videos.js
import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
const router = express.Router();

const authMiddleware = async (req, res, next) => {
  const token = req.header("Authorization")?.split(" ")[1];
  if(!token) return res.status(401).json({ msg: "No token, authorization denied" });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ msg: "Token is not valid" });
  }
};

// Example protected endpoint returning video metadata
router.get("/", authMiddleware, async (req, res) => {
  // Static example for Stage 1
  const videos = [
    { id: 1, title: "Lesson 1 - Intro", src: "/protected_videos/lesson1.mp4" },
    { id: 2, title: "Lesson 2 - Next", src: "/protected_videos/lesson2.mp4" }
  ];
  res.json({ videos });
});

export default router;
