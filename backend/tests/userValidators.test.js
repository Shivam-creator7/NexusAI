import test from "node:test";
import assert from "node:assert/strict";
import { signupSchema, loginSchema } from "../validators/userValidators.js";

test("signupSchema accepts valid user input and normalizes email", () => {
  const result = signupSchema.safeParse({
    name: "  Arun Kumar  ",
    age: 21,
    email: "  Arun.Kumar@Example.COM ",
    password: "Strong@123",
  });

  assert.equal(result.success, true);
  assert.equal(result.data.name, "Arun Kumar");
  assert.equal(result.data.email, "arun.kumar@example.com");
});

test("signupSchema rejects short names and weak passwords", () => {
  const shortName = signupSchema.safeParse({
    name: "Al",
    email: "al@example.com",
    password: "Strong@123",
  });
  assert.equal(shortName.success, false);

  const weakPassword = signupSchema.safeParse({
    name: "Alice",
    email: "alice@example.com",
    password: "weakpassword",
  });
  assert.equal(weakPassword.success, false);
});

test("loginSchema normalizes email and rejects invalid email", () => {
  const valid = loginSchema.safeParse({
    email: " Student@Test.ORG ",
    password: "Valid#Password1",
  });
  assert.equal(valid.success, true);
  assert.equal(valid.data.email, "student@test.org");

  const invalid = loginSchema.safeParse({
    email: "not-an-email",
    password: "Valid#Password1",
  });
  assert.equal(invalid.success, false);
});
