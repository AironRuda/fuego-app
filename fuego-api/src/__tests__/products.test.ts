/**
 * Integration tests — Products API
 */

import request from "supertest";
import app from "../app";
import { prisma } from "../lib/prisma";

let productId: string;

beforeAll(async () => {
  await prisma.product.deleteMany();

  const product = await prisma.product.create({
    data: {
      slug: "test-burrito",
      name: "Test Burrito",
      description: "A burrito for testing",
      basePrice: 1399,
      imageUrl: "",
      category: "Burritos",
      available: true,
      proteins: [{ id: "carnitas", name: "Carnitas", extraPrice: 0 }],
      toppings: [{ id: "guacamole", name: "Guacamole", extraPrice: 150 }],
      salsas: [{ id: "salsa-verde", name: "Salsa Verde", spiceLevel: "mild", extraPrice: 0 }],
    },
  });

  productId = product.id;
});

afterAll(async () => {
  await prisma.product.deleteMany();
  await prisma.$disconnect();
});

// ─── GET /api/products ───────────────────────────────────────────────────────

describe("GET /api/products", () => {
  it("returns 200 with a list of products", async () => {
    const res = await request(app).get("/api/products");

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it("each product contains required fields", async () => {
    const res = await request(app).get("/api/products");
    const product = res.body[0];

    expect(product.id).toBeDefined();
    expect(product.name).toBeDefined();
    expect(product.basePrice).toBeDefined();
    expect(product.category).toBeDefined();
    expect(Array.isArray(product.proteins)).toBe(true);
    expect(Array.isArray(product.toppings)).toBe(true);
    expect(Array.isArray(product.salsas)).toBe(true);
  });
});

// ─── GET /api/products/:id ───────────────────────────────────────────────────

describe("GET /api/products/:id", () => {
  it("returns the product by ID", async () => {
    const res = await request(app).get(`/api/products/${productId}`);

    expect(res.status).toBe(200);
    expect(res.body.id).toBe(productId);
    expect(res.body.name).toBe("Test Burrito");
    expect(res.body.basePrice).toBe(1399);
  });

  it("returns 404 for a non-existent product ID", async () => {
    const res = await request(app).get("/api/products/000000000000000000000000");
    expect(res.status).toBe(404);
  });
});
