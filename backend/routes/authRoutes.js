const crypto = require("crypto");
const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const rateLimit = require("express-rate-limit");

const { UserModel } = require("../model/UserModel");
const { requireAuth, verifyCsrf } = require("../middleware/authMiddleware");

const router = express.Router();

const SALT_ROUNDS = 12;
const BCRYPT_MAX_BYTES = 72;
const MIN_PASSWORD_LENGTH = 8;
const TOKEN_EXPIRY = "7d";
const TOKEN_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const getCookieOptions = (httpOnly) => ({
  httpOnly,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
});

const sanitizeUser = (user) => ({
  id: user._id,
  fullName: user.fullName,
  email: user.email,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

const normalizeEmail = (email) =>
  typeof email === "string" ? email.trim().toLowerCase() : "";

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: "Too many login attempts. Please try again after 15 minutes.",
  },
});

router.get("/csrf-token", (req, res) => {
  const csrfToken = crypto.randomBytes(32).toString("hex");
  res.cookie("csrfToken", csrfToken, {
    ...getCookieOptions(false),
    maxAge: 24 * 60 * 60 * 1000,
  });
  return res.json({ csrfToken });
});

router.post("/signup", verifyCsrf, async (req, res) => {
  try {
    const fullName =
      typeof req.body?.fullName === "string" ? req.body.fullName.trim() : "";
    const email = normalizeEmail(req.body?.email);
    const password =
      typeof req.body?.password === "string" ? req.body.password : "";

    if (!fullName || fullName.length < 2) {
      return res
        .status(400)
        .json({ message: "Full name must be at least 2 characters" });
    }

    if (fullName.length > 80) {
      return res
        .status(400)
        .json({ message: "Full name cannot exceed 80 characters" });
    }

    if (!email || !EMAIL_REGEX.test(email)) {
      return res
        .status(400)
        .json({ message: "Please enter a valid email address" });
    }

    if (password.length < MIN_PASSWORD_LENGTH) {
      return res.status(400).json({
        message: `Password must be at least ${MIN_PASSWORD_LENGTH} characters`,
      });
    }

    if (Buffer.byteLength(password, "utf8") > BCRYPT_MAX_BYTES) {
      return res.status(400).json({
        message: "Password cannot exceed 72 bytes",
      });
    }

    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return res
        .status(409)
        .json({ message: "An account with this email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    const newUser = new UserModel({
      fullName,
      email,
      password: hashedPassword,
    });

    const savedUser = await newUser.save();

    return res.status(201).json({
      message: "Account created successfully. Please log in.",
      user: sanitizeUser(savedUser),
    });
  } catch (err) {
    if (err.code === 11000) {
      return res
        .status(409)
        .json({ message: "An account with this email already exists" });
    }
    console.error("Signup error:", err);
    return res.status(500).json({ message: "Failed to create account" });
  }
});

router.post("/login", loginLimiter, verifyCsrf, async (req, res) => {
  try {
    const email = normalizeEmail(req.body?.email);
    const password =
      typeof req.body?.password === "string" ? req.body.password : "";

    if (!email || !EMAIL_REGEX.test(email) || !password) {
      return res
        .status(400)
        .json({ message: "Please enter a valid email and password" });
    }

    if (Buffer.byteLength(password, "utf8") > BCRYPT_MAX_BYTES) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      console.error("JWT_SECRET is not configured");
      return res.status(500).json({ message: "Server configuration error" });
    }

    const user = await UserModel.findOne({ email }).select("+password");
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign({ userId: user._id.toString() }, secret, {
      expiresIn: TOKEN_EXPIRY,
    });

    res.cookie("token", token, {
      ...getCookieOptions(true),
      maxAge: TOKEN_MAX_AGE_MS,
    });

    return res.json({
      message: "Logged in successfully",
      user: sanitizeUser(user),
    });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ message: "Failed to log in" });
  }
});

router.post("/logout", verifyCsrf, (req, res) => {
  res.clearCookie("token", getCookieOptions(true));
  return res.json({ message: "Logged out successfully" });
});

router.get("/me", requireAuth, (req, res) => {
  return res.json({ user: sanitizeUser(req.user) });
});

module.exports = router;
