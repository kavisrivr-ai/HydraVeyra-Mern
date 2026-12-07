
const User = require("../models/User");

const {
  hashPassword,
  comparePassword,
  createToken
} = require("../utils/authUtils");

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 24 * 60 * 60 * 1000,
  path: "/"
};

const adminEmails = () => {
  return (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map(email => email.trim().toLowerCase())
    .filter(Boolean);
};

const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role === "admin" ? "admin" : "member"
});

const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name?.trim() || !email?.trim() || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters"
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      email: normalizedEmail
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already registered"
      });
    }

    const role = adminEmails().includes(normalizedEmail)
      ? "admin"
      : "member";

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      passwordHash: await hashPassword(password),
      role
    });

    res.cookie(
      "hydra_token",
      createToken(user._id),
      cookieOptions
    );

    return res.status(201).json({
      success: true,
      message: "Registration successful",
      user: publicUser(user)
    });

  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email?.trim() || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password required"
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({
      email: normalizedEmail
    }).select("+passwordHash");

    if (!user || !(await comparePassword(password, user.passwordHash))) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    if (adminEmails().includes(normalizedEmail)) {
      user.role = "admin";
      await user.save();
    } else if (user.role === "user") {
      user.role = "member";
      await user.save();
    }

    res.cookie(
      "hydra_token",
      createToken(user._id),
      cookieOptions
    );

    return res.status(200).json({
      success: true,
      message: "Login successful",
      user: publicUser(user)
    });

  } catch (error) {
    next(error);
  }
};

const getMe = async (req, res) => {
  return res.json({
    success: true,
    user: publicUser(req.user)
  });
};

const logout = (req, res) => {
  res.clearCookie("hydra_token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/"
  });

  return res.json({
    success: true,
    message: "Logged out successfully"
  });
};

module.exports = {
  register,
  login,
  getMe,
  logout
};
