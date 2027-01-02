import { render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { LanguageProvider } from "@/components/site/language-provider";
import { ContactSection } from "@/components/site/contact-section";

afterEach(() => {
  cleanup();
  localStorage.clear();
});
describe.each(["en", "es"] as const)("WhatsApp contact (%s)", (language) => {
  it("replaces the form and keeps direct contact links", () => {
    localStorage.setItem("sg-language", language);
    const { container } = render(<LanguageProvider><ContactSection /></LanguageProvider>);
    const label = language === "es" ? "Enviar consulta por WhatsApp" : "Send enquiry via WhatsApp";
    const link = screen.getByRole("link", { name: label });
    const destination = new URL(link.getAttribute("href")!);
    expect(destination.origin + destination.pathname).toBe("https://wa.me/34606064795");
    expect(destination.searchParams.get("text")).toBeTruthy();
    expect(container.querySelector("form")).toBeNull();
    expect(container.querySelector('a[href="mailto:info@sgdigitalengineering.com"]')).not.toBeNull();
    expect(container.querySelector('a[href="tel:+34606064795"]')).not.toBeNull();
  });
  it("preserves the selected proposal as an editable WhatsApp message", () => {
    localStorage.setItem("sg-language", language);
    const message = "Proposal: design & AI\n• Website";
    render(<LanguageProvider><ContactSection prefill={message} /></LanguageProvider>);
    const label = language === "es" ? "Enviar consulta por WhatsApp" : "Send enquiry via WhatsApp";
    expect(new URL(screen.getByRole("link", { name: label }).getAttribute("href")!).searchParams.get("text")).toBe(message);
  });
});
