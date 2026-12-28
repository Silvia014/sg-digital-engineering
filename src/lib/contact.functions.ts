import { createServerFn } from "@tanstack/react-start";
import { contactRouting } from "./contact-routing.server";
import { z } from "zod";
import { contactSchema } from "./contact-schema";

const inquirySchema = contactSchema.extend({
  website: z.string().max(200).optional(),
});

export const getContactDeliveryStatus = createServerFn({ method: "GET" }).handler(async () => ({
  enabled: Boolean(process.env["RESEND_API_KEY"] && contactRouting(process.env)),
}));

export const sendContactInquiry = createServerFn({ method: "POST" })
  .validator(inquirySchema)
  .handler(async ({ data }) => {
    // Bots filling the hidden honeypot receive a silent acknowledgement.
    if (data.website) return { sent: true };
    const apiKey = process.env["RESEND_API_KEY"];
    const routing = contactRouting(process.env);
    if (!apiKey || !routing) return { sent: false };
    const content = [
      "SG Digital Engineering — new project enquiry",
      "",
      "Name: " + data.name,
      "Email: " + data.email,
      "Company / project: " + (data.company || "—"),
      "",
      data.message,
    ].join("\n");
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + apiKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...routing,
          reply_to: data.email,
          subject: "New SG Digital Engineering project enquiry",
          text: content,
        }),
      });
      if (!response.ok) {
        console.error("Email provider returned status", response.status);
        return { sent: false };
      }
      return { sent: true };
    } catch (error) {
      console.error("Email delivery unavailable", error);
      return { sent: false };
    }
  });
