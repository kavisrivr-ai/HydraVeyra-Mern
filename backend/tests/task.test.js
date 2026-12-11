
jest.mock("../models/User");
jest.mock("../models/Task");

jest.mock("../utils/authUtils", () => ({
  verifyToken: jest.fn()
}));

jest.mock("../services/activityService", () => ({
  logActivity: jest.fn()
}));

const request = require("supertest");
const app = require("../app");
const User = require("../models/User");
const Task = require("../models/Task");
const { verifyToken } = require("../utils/authUtils");

const admin = {
  _id: "507f1f77bcf86cd799439011",
  name: "Admin",
  email: "admin@example.com",
  role: "admin"
};

const member = {
  _id: "507f1f77bcf86cd799439012",
  name: "Member",
  email: "member@example.com",
  role: "member"
};

const task = {
  _id: "507f1f77bcf86cd799439013",
  title: "River Water Inspection",
  description: "Inspect water quality",
  status: "Pending",
  priority: "High",
  user: admin._id
};

const authenticateAs = (user) => {
  verifyToken.mockReturnValue({ sub: user._id });
  User.findById.mockResolvedValue(user);
};

describe("HydraVeyra Task CRUD API", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("GET /api/tasks - should reject unauthenticated request", async () => {
    const response = await request(app).get("/api/tasks");

    expect(response.status).toBe(401);
  });

  test("GET /api/tasks - should retrieve tasks for admin", async () => {
    authenticateAs(admin);

    Task.find.mockReturnValue({
      populate: jest.fn().mockReturnValue({
        sort: jest.fn().mockResolvedValue([task])
      })
    });

    const response = await request(app)
      .get("/api/tasks")
      .set("Authorization", "Bearer admin-token");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.count).toBe(1);
  });

  test("POST /api/tasks - admin should create a task", async () => {
    authenticateAs(admin);
    Task.create.mockResolvedValue(task);

    const response = await request(app)
      .post("/api/tasks")
      .set("Authorization", "Bearer admin-token")
      .send({
        title: "River Water Inspection",
        description: "Inspect water quality",
        priority: "High"
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(Task.create).toHaveBeenCalledWith(
      expect.objectContaining({
        title: "River Water Inspection",
        user: admin._id
      })
    );
  });

  test("POST /api/tasks - should reject empty title", async () => {
    authenticateAs(admin);

    const response = await request(app)
      .post("/api/tasks")
      .set("Authorization", "Bearer admin-token")
      .send({ title: " " });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Task title is required");
  });

  test("POST /api/tasks - member should not create a task", async () => {
    authenticateAs(member);

    const response = await request(app)
      .post("/api/tasks")
      .set("Authorization", "Bearer member-token")
      .send({ title: "Member task" });

    expect(response.status).toBe(403);
  });

  test("GET /api/tasks/:id - should retrieve a task", async () => {
    authenticateAs(admin);

    Task.findOne.mockReturnValue({
      populate: jest.fn().mockResolvedValue(task)
    });

    const response = await request(app)
      .get(`/api/tasks/${task._id}`)
      .set("Authorization", "Bearer admin-token");

    expect(response.status).toBe(200);
    expect(response.body.task.title).toBe(task.title);
  });

  test("GET /api/tasks/:id - should reject invalid ID", async () => {
    authenticateAs(admin);

    const response = await request(app)
      .get("/api/tasks/invalid-id")
      .set("Authorization", "Bearer admin-token");

    expect(response.status).toBe(400);
  });

  test("PUT /api/tasks/:id - admin should update a task", async () => {
    authenticateAs(admin);

    Task.findOneAndUpdate.mockResolvedValue({
      ...task,
      title: "Updated River Inspection"
    });

    const response = await request(app)
      .put(`/api/tasks/${task._id}`)
      .set("Authorization", "Bearer admin-token")
      .send({
        title: "Updated River Inspection"
      });

    expect(response.status).toBe(200);
    expect(response.body.task.title).toBe("Updated River Inspection");
  });

  test("PUT /api/tasks/:id - member should not update a task", async () => {
    authenticateAs(member);

    const response = await request(app)
      .put(`/api/tasks/${task._id}`)
      .set("Authorization", "Bearer member-token")
      .send({ title: "Changed title" });

    expect(response.status).toBe(403);
  });

  test("DELETE /api/tasks/:id - admin should delete a task", async () => {
    authenticateAs(admin);
    Task.findOneAndDelete.mockResolvedValue(task);

    const response = await request(app)
      .delete(`/api/tasks/${task._id}`)
      .set("Authorization", "Bearer admin-token");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  });

  test("DELETE /api/tasks/:id - member should not delete a task", async () => {
    authenticateAs(member);

    const response = await request(app)
      .delete(`/api/tasks/${task._id}`)
      .set("Authorization", "Bearer member-token");

    expect(response.status).toBe(403);
  });
});
