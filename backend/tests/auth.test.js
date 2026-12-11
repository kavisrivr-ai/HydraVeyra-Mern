
jest.mock("../models/User");

jest.mock("../utils/authUtils", () => ({
  hashPassword: jest.fn().mockResolvedValue("hashed-password"),
  comparePassword: jest.fn(),
  createToken: jest.fn().mockReturnValue("test-jwt-token"),
  verifyToken: jest.fn()
}));

jest.mock("../services/activityService", () => ({
  logActivity: jest.fn()
}));

const request = require("supertest");
const app = require("../app");
const User = require("../models/User");
const {
  comparePassword,
  verifyToken
} = require("../utils/authUtils");

const testUser = {
  _id: "507f1f77bcf86cd799439011",
  name: "Test User",
  email: "test@example.com",
  passwordHash: "hashed-password",
  role: "member",
  save: jest.fn().mockResolvedValue(true)
};

describe("HydraVeyra Authentication API", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("POST /api/auth/register - should register a user", async () => {
    User.findOne.mockResolvedValue(null);
    User.create.mockResolvedValue(testUser);

    const response = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Test User",
        email: "test@example.com",
        password: "password123"
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.user.email).toBe("test@example.com");
    expect(response.headers["set-cookie"]).toBeDefined();
  });

  test("POST /api/auth/register - should reject missing fields", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({
        name: "",
        email: "",
        password: ""
      });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });

  test("POST /api/auth/register - should reject duplicate email", async () => {
    User.findOne.mockResolvedValue(testUser);

    const response = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Test User",
        email: "test@example.com",
        password: "password123"
      });

    expect(response.status).toBe(409);
  });

  test("POST /api/auth/login - should login with valid credentials", async () => {
    User.findOne.mockReturnValue({
      select: jest.fn().mockResolvedValue(testUser)
    });

    comparePassword.mockResolvedValue(true);

    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: "test@example.com",
        password: "password123"
      });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.headers["set-cookie"]).toBeDefined();
  });

  test("POST /api/auth/login - should reject invalid password", async () => {
    User.findOne.mockReturnValue({
      select: jest.fn().mockResolvedValue(testUser)
    });

    comparePassword.mockResolvedValue(false);

    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: "test@example.com",
        password: "wrongpassword"
      });

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
  });

  test("GET /api/auth/me - should reject missing token", async () => {
    const response = await request(app)
      .get("/api/auth/me");

    expect(response.status).toBe(401);
  });

  test("GET /api/auth/me - should return authenticated user", async () => {
    verifyToken.mockReturnValue({
      sub: testUser._id
    });

    User.findById.mockResolvedValue(testUser);

    const response = await request(app)
      .get("/api/auth/me")
      .set("Authorization", "Bearer valid-test-token");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.user.email).toBe("test@example.com");
  });

  test("GET /api/auth/me - should reject invalid token", async () => {
    verifyToken.mockImplementation(() => {
      throw new Error("Invalid token");
    });

    const response = await request(app)
      .get("/api/auth/me")
      .set("Authorization", "Bearer invalid-token");

    expect(response.status).toBe(401);
  });

  test("POST /api/auth/logout - should clear login cookie", async () => {
    const response = await request(app)
      .post("/api/auth/logout");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.headers["set-cookie"]).toBeDefined();
  });
});
