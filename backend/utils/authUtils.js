
const crypto = require("crypto");
const { promisify } = require("util");
const jwt = require("jsonwebtoken");

const scrypt = promisify(crypto.scrypt);

const hashPassword = async (password) => {
  const salt = crypto.randomBytes(16).toString("hex");

  const hash = await scrypt(password, salt, 64);

  return `${salt}:${hash.toString("hex")}`;
};

const comparePassword = async (password, storedHash) => {
  try {
    if (!storedHash) return false;

    const [salt, originalHash] = storedHash.split(":");

    if (!salt || !originalHash) return false;

    const hash = await scrypt(password, salt, 64);

    const originalBuffer = Buffer.from(originalHash, "hex");

    if (originalBuffer.length !== hash.length) return false;

    return crypto.timingSafeEqual(hash, originalBuffer);

  } catch (error) {
    console.error(error.message);
    return false;
  }
};

const createToken = (userId) => {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error("JWT_SECRET must contain at least 32 characters");
  }

  return jwt.sign(
    { sub: userId.toString() },
    process.env.JWT_SECRET,
    {
      expiresIn: "24h",
      algorithm: "HS256"
    }
  );
};

const verifyToken = (token) => {
  return jwt.verify(
    token,
    process.env.JWT_SECRET,
    { algorithms: ["HS256"] }
  );
};

module.exports = {
  hashPassword,
  comparePassword,
  createToken,
  verifyToken
};
