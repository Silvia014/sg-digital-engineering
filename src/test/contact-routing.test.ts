import { expect, it } from "vitest";
import { contactRouting } from "../lib/contact-routing.server";

const env = { CONTACT_EMAIL_TO: "backup@example.com", CONTACT_EMAIL_FROM: "forms@example.org" };

it("sends business enquiries with a blind copy to the configured private inbox", () => {
  expect(contactRouting(env)).toEqual({
    from: env.CONTACT_EMAIL_FROM,
    to: ["info@sgdigitalengineering.com"],
    bcc: ["backup@example.com"],
  });
});

it("uses only the account email for sandbox tests and disables sandbox on production Vercel", () => {
  const test = { ...env, RESEND_TEST_MODE: "true" };
  expect(contactRouting(test)).toEqual({ from: "onboarding@resend.dev", to: [env.CONTACT_EMAIL_TO] });
  expect(contactRouting({ ...test, VERCEL_ENV: "production" })).toBeNull();
});

it("requires a sender and two distinct valid destinations in live mode", () => {
  expect(contactRouting({})).toBeNull();
  expect(contactRouting({ ...env, CONTACT_EMAIL_FROM: "" })).toBeNull();
  expect(contactRouting({ ...env, CONTACT_EMAIL_TO: "invalid" })).toBeNull();
  expect(contactRouting({ ...env, CONTACT_BUSINESS_EMAIL: "BACKUP@example.com" })).toBeNull();
});
