import { z } from "zod";

const mailbox = z.string().trim().email();

export function contactRouting(env: Record<string, string | undefined>) {
  const personal = mailbox.safeParse(env["CONTACT_EMAIL_TO"]);
  if (!personal.success) return null;
  if (env["RESEND_TEST_MODE"] === "true") {
    // The Resend sandbox can only deliver to the registered address.
    if (env["VERCEL_ENV"] === "production") return null;
    return { from: "onboarding@resend.dev", to: [personal.data] };
  }
  const from = env["CONTACT_EMAIL_FROM"]?.trim();
  const business = mailbox.safeParse(env["CONTACT_BUSINESS_EMAIL"] ?? "info@sgdigitalengineering.com");
  if (!from || !business.success || business.data.toLowerCase() === personal.data.toLowerCase()) {
    return null;
  }
  return { from, to: [business.data], bcc: [personal.data] };
}
