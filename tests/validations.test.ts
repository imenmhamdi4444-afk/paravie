import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  createOrderSchema,
  loginSchema,
  productSchema,
  registerSchema,
} from "../src/lib/validations.ts";

describe("validations", () => {
  it("accepts valid login", () => {
    const r = loginSchema.safeParse({
      email: "test@test.com",
      password: "secret",
    });
    assert.equal(r.success, true);
  });

  it("rejects invalid email", () => {
    const r = loginSchema.safeParse({ email: "bad", password: "x" });
    assert.equal(r.success, false);
  });

  it("accepts valid order", () => {
    const r = createOrderSchema.safeParse({
      firstName: "Ali",
      lastName: "Ben",
      phone: "+21622123456",
      address: "Rue 1",
      city: "Tunis",
      items: [{ productId: "p1", quantity: 1, price: 10 }],
      subtotal: 10,
      deliveryFee: 7,
      total: 17,
    });
    assert.equal(r.success, true);
  });

  it("rejects empty cart", () => {
    const r = createOrderSchema.safeParse({
      firstName: "Ali",
      lastName: "Ben",
      phone: "+21622123456",
      address: "Rue 1",
      city: "Tunis",
      items: [],
      subtotal: 0,
      deliveryFee: 7,
      total: 7,
    });
    assert.equal(r.success, false);
  });

  it("accepts product with empty image", () => {
    const r = productSchema.safeParse({
      name: "Vitamine C",
      price: 25,
      categoryId: "cat1",
      image: "",
      inStock: true,
    });
    assert.equal(r.success, true);
    if (r.success) assert.equal(r.data.image, null);
  });

  it("rejects short password on register", () => {
    const r = registerSchema.safeParse({
      email: "a@b.com",
      password: "123",
      firstName: "A",
      lastName: "B",
    });
    assert.equal(r.success, false);
  });
});
