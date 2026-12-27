import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact-schema";

const validInquiry = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  company: "Analytical Engines",
  message: "I would like to discuss a new digital product for my business.",
};

describe("contact inquiry validation", () => {
  it("accepts a complete valid inquiry", () => {
    expect(contactSchema.safeParse(validInquiry).success).toBe(true);
  });

  it("rejects an invalid email address", () => {
    expect(contactSchema.safeParse({ ...validInquiry, email: "not-an-email" }).success).toBe(false);
  });

  it("rejects a message that is too short to be useful", () => {
    expect(contactSchema.safeParse({ ...validInquiry, message: "Too short" }).success).toBe(false);
  });
});