/**
 * Integration tests — Orders API
 * These tests hit the real Express routes and MongoDB (fuego-test database).
 * Run order is sequential (--runInBand) to avoid race conditions.
 */

import request from "supertest";
import app from "../app";
import { prisma } from "../lib/prisma";

// Shared state across tests
let orderId: string;
let productId: string;

beforeAll(async () => {
  // Clean test database and insert a product to use in tests
  await prisma.orderEvent.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.pricingConfig.deleteMany();

  const product = await prisma.product.create({
    data: {
      slug: "test-taco",
      name: "Test Taco",
      description: "A taco for testing",
      basePrice: 1199,
      imageUrl: "",
      category: "Tacos",
      available: true,
      proteins: [
        { id: "grilled-chicken", name: "Grilled Chicken", extraPrice: 0 },
      ],
      toppings: [{ id: "guacamole", name: "Guacamole", extraPrice: 150 }],
      salsas: [
        {
          id: "chipotle",
          name: "Chipotle Salsa",
          spiceLevel: "medium",
          extraPrice: 0,
        },
      ],
    },
  });

  await prisma.pricingConfig.create({
    data: { taxRate: 0.1, serviceFee: 250 },
  });

  productId = product.id;
});

afterAll(async () => {
  await prisma.orderEvent.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.pricingConfig.deleteMany();
  await prisma.$disconnect();
});

// ─── POST /api/orders ────────────────────────────────────────────────────────

describe("POST /api/orders", () => {
  it("creates a new order in DRAFT status and returns 202", async () => {
    const res = await request(app).post("/api/orders");

    expect(res.status).toBe(202);
    expect(res.body.status).toBe("DRAFT");
    expect(res.body.id).toBeDefined();
    expect(res.body.items).toHaveLength(0);

    orderId = res.body.id;
  });

  it("returns the existing DRAFT order instead of creating a new one", async () => {
    const res = await request(app).post("/api/orders");

    expect(res.status).toBe(202);
    expect(res.body.id).toBe(orderId); // same order, not a new one
  });
});

// ─── POST /api/orders/:id/items ──────────────────────────────────────────────

describe("POST /api/orders/:id/items", () => {
  it("adds an item to the order and recalculates totals", async () => {
    const res = await request(app)
      .post(`/api/orders/${orderId}/items`)
      .send({
        productId,
        quantity: 1,
        customization: {
          selectedProtein: {
            id: "grilled-chicken",
            name: "Grilled Chicken",
            extraPrice: 0,
          },
          selectedToppings: [],
          selectedSalsas: [],
        },
      });

    expect(res.status).toBe(200);
    expect(res.body.items).toHaveLength(1);
    expect(res.body.items[0].productName).toBe("Test Taco");
    expect(res.body.subtotal).toBe(1199);
    expect(res.body.tax).toBe(120); // 1199 * 0.1 = 119.9 → rounded to 120
    expect(res.body.serviceFee).toBe(250);
    expect(res.body.total).toBe(1569);
  });

  it("returns 500 if the order does not exist", async () => {
    const res = await request(app)
      .post("/api/orders/000000000000000000000000/items")
      .send({
        productId,
        quantity: 1,
        customization: {
          selectedProtein: null,
          selectedToppings: [],
          selectedSalsas: [],
        },
      });

    expect(res.status).toBe(500);
  });
});

// ─── GET /api/orders/:id ─────────────────────────────────────────────────────

describe("GET /api/orders/:id", () => {
  it("returns the order with its items", async () => {
    const res = await request(app).get(`/api/orders/${orderId}`);

    expect(res.status).toBe(200);
    expect(res.body.id).toBe(orderId);
    expect(res.body.items).toHaveLength(1);
  });

  it("returns 500 if order does not exist", async () => {
    const res = await request(app).get("/api/orders/000000000000000000000000");
    expect(res.status).toBe(500);
  });
});

// ─── POST /api/orders/:id/place ──────────────────────────────────────────────

describe("POST /api/orders/:id/place", () => {
  it("returns 400 if Idempotency-Key header is missing", async () => {
    const res = await request(app).post(`/api/orders/${orderId}/place`);
    expect(res.status).toBe(400);
    expect(res.body.message).toBe("Idempotency-Key header is required");
  });

  it("places the order and changes status to PLACED", async () => {
    const res = await request(app)
      .post(`/api/orders/${orderId}/place`)
      .set("Idempotency-Key", "test-idem-key-001");

    expect(res.status).toBe(200);
    expect(res.body.status).toBe("PLACED");
    expect(res.body.idempotencyKey).toBe("test-idem-key-001");
  });

  it("is idempotent — returns same order on duplicate request", async () => {
    const res = await request(app)
      .post(`/api/orders/${orderId}/place`)
      .set("Idempotency-Key", "test-idem-key-001");

    expect(res.status).toBe(200);
    expect(res.body.id).toBe(orderId);
    expect(res.body.status).toBe("PLACED");
  });

  it("returns 500 if trying to place an already placed order with a new key", async () => {
    const res = await request(app)
      .post(`/api/orders/${orderId}/place`)
      .set("Idempotency-Key", "test-idem-key-002");

    expect(res.status).toBe(500);
  });
});

// ─── GET /api/orders/:id/timeline ────────────────────────────────────────────

describe("GET /api/orders/:id/timeline", () => {
  it("returns paginated events for the order", async () => {
    const res = await request(app).get(`/api/orders/${orderId}/timeline`);

    expect(res.status).toBe(200);
    expect(res.body.data).toBeInstanceOf(Array);
    expect(res.body.data.length).toBeGreaterThan(0);
    expect(res.body.pagination).toMatchObject({
      page: 1,
      pageSize: 10,
    });
  });

  it("events contain required fields", async () => {
    const res = await request(app).get(`/api/orders/${orderId}/timeline`);
    const event = res.body.data[0];

    expect(event.eventId).toBeDefined();
    expect(event.orderId).toBeDefined();
    expect(event.correlationId).toBeDefined();
    expect(event.type).toBeDefined();
    expect(event.source).toBeDefined();
    expect(event.timestamp).toBeDefined();
  });

  it("respects pageSize query param", async () => {
    const res = await request(app)
      .get(`/api/orders/${orderId}/timeline`)
      .query({ pageSize: 2 });

    expect(res.status).toBe(200);
    expect(res.body.data.length).toBeLessThanOrEqual(2);
    expect(res.body.pagination.pageSize).toBe(2);
  });

  it("caps pageSize at 50 even if a larger value is requested", async () => {
    const res = await request(app)
      .get(`/api/orders/${orderId}/timeline`)
      .query({ pageSize: 999 });

    expect(res.status).toBe(200);
    expect(res.body.pagination.pageSize).toBe(50);
  });

  it("returns empty data array for a page beyond total pages", async () => {
    const res = await request(app)
      .get(`/api/orders/${orderId}/timeline`)
      .query({ page: 999 });

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(0);
  });
});
