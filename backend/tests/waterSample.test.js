
jest.mock("../models/User");
jest.mock("../models/WaterSample");

jest.mock("../utils/authUtils", () => ({
  verifyToken: jest.fn()
}));

jest.mock("../services/activityService", () => ({
  logActivity: jest.fn()
}));

const request = require("supertest");
const app = require("../app");

const User = require("../models/User");
const WaterSample = require("../models/WaterSample");
const { verifyToken } = require("../utils/authUtils");

const member = {
  _id: "507f1f77bcf86cd799439012",
  name: "Test Member",
  email: "member@example.com",
  role: "member"
};

const sample = {
  _id: "507f1f77bcf86cd799439013",
  riverName: "Noyyal",
  location: "Tiruppur",
  sampleDate: new Date("2026-12-08"),
  pH: 7.2,
  turbidity: 3,
  temperature: 27,
  dissolvedOxygen: 6.5,
  createdBy: member._id
};

const authenticate = () => {
  verifyToken.mockReturnValue({ sub: member._id });
  User.findById.mockResolvedValue(member);
};

describe("HydraVeyra Water Sample CRUD API", () => {

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("GET /api/water-samples - should reject unauthenticated requests", async () => {
    const response = await request(app)
      .get("/api/water-samples");

    expect(response.status).toBe(401);
  });

  test("POST /api/water-samples - should create a water sample", async () => {
    authenticate();

    WaterSample.create.mockResolvedValue(sample);

    const response = await request(app)
      .post("/api/water-samples")
      .set("Authorization", "Bearer member-token")
      .send({
        riverName: "Noyyal",
        location: "Tiruppur",
        sampleDate: "2026-12-08",
        pH: 7.2,
        turbidity: 3,
        temperature: 27,
        dissolvedOxygen: 6.5
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);

    expect(WaterSample.create).toHaveBeenCalledWith(
      expect.objectContaining({
        riverName: "Noyyal",
        createdBy: member._id
      })
    );
  });

  test("POST /api/water-samples - should reject invalid input", async () => {
    authenticate();

    const response = await request(app)
      .post("/api/water-samples")
      .set("Authorization", "Bearer member-token")
      .send({
        riverName: { invalid: true }
      });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });

  test("GET /api/water-samples - should retrieve water samples", async () => {
    authenticate();

    WaterSample.find.mockReturnValue({
      sort: jest.fn().mockResolvedValue([sample])
    });

    const response = await request(app)
      .get("/api/water-samples")
      .set("Authorization", "Bearer member-token");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.count).toBe(1);
  });

  test("PUT /api/water-samples/:id - should update a water sample", async () => {
    authenticate();

    WaterSample.findByIdAndUpdate.mockResolvedValue({
      ...sample,
      pH: 7.5
    });

    const response = await request(app)
      .put(`/api/water-samples/${sample._id}`)
      .set("Authorization", "Bearer member-token")
      .send({ pH: 7.5 });

    expect(response.status).toBe(200);
    expect(response.body.data.pH).toBe(7.5);
  });

  test("PUT /api/water-samples/:id - should return 404 for missing sample", async () => {
    authenticate();

    WaterSample.findByIdAndUpdate.mockResolvedValue(null);

    const response = await request(app)
      .put(`/api/water-samples/${sample._id}`)
      .set("Authorization", "Bearer member-token")
      .send({ pH: 7.5 });

    expect(response.status).toBe(404);
  });

  test("DELETE /api/water-samples/:id - should delete a water sample", async () => {
    authenticate();

    WaterSample.findByIdAndDelete.mockResolvedValue(sample);

    const response = await request(app)
      .delete(`/api/water-samples/${sample._id}`)
      .set("Authorization", "Bearer member-token");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  });

  test("DELETE /api/water-samples/:id - should return 404 for missing sample", async () => {
    authenticate();

    WaterSample.findByIdAndDelete.mockResolvedValue(null);

    const response = await request(app)
      .delete(`/api/water-samples/${sample._id}`)
      .set("Authorization", "Bearer member-token");

    expect(response.status).toBe(404);
  });

});
