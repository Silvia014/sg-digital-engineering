import { useEffect, useState, type FormEvent } from "react";
import { getContactDeliveryStatus, sendContactInquiry } from "@/lib/contact.functions";
import { Check, Clipboard, Mail, MessageCircle, Pencil, Phone, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactFormValues } from "@/lib/contact-schema";
import { useLanguage } from "./language-provider";

type ContactSectionProps = {
  prefill?: string;
};

type FieldErrors = Partial<Record<keyof ContactFormValues, string>>;

export function ContactSection({ prefill }: ContactSectionProps) {
  const { copy, language } = useLanguage();
  const contactLink = "flex min-h-11 items-center gap-3 rounded-md text-sm font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary sm:text-base";
  const [deliveryEnabled, setDeliveryEnabled] = useState(false);
  const [sendState, setSendState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [website, setWebsite] = useState("");

  useEffect(() => {
    getContactDeliveryStatus().then(({ enabled }) => setDeliveryEnabled(enabled)).catch(() => setDeliveryEnabled(false));
  }, []);
  const [form, setForm] = useState<ContactFormValues>({
    name: "",
    email: "",
    company: "",
    message: prefill ?? "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [preparedText, setPreparedText] = useState("");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");

  useEffect(() => {
    if (!prefill) return;
    setForm((current) => ({ ...current, message: prefill }));
    setPreparedText("");
    setCopyState("idle");
  }, [prefill]);

  const updateField = (field: keyof ContactFormValues, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[field];
      return next;
    });
    setPreparedText("");
    setCopyState("idle");
    setSendState("idle");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = contactSchema.safeParse(form);

    if (!result.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if (field === "name" || field === "email" || field === "company" || field === "message") {
          const translated = copy.contact.errors[issue.message as keyof typeof copy.contact.errors];
          nextErrors[field] = translated ?? issue.message;
        }
      }
      setErrors(nextErrors);
      setPreparedText("");
      return;
    }

    const data = result.data;
    const text = [
      copy.contact.inquiryIntro,
      "",
      `${copy.contact.name}: ${data.name}`,
      `${copy.contact.email}: ${data.email}`,
      `${copy.contact.company}: ${data.company || "—"}`,
      "",
      `${copy.contact.message}:`,
      data.message,
    ].join("\n");
    setPreparedText(text);
    setCopyState("idle");
    if (!deliveryEnabled) return;
    setSendState("sending");
    try {
      const response = await sendContactInquiry({ data: { ...data, website } });
      setSendState(response.sent ? "sent" : "error");
    } catch {
      setSendState("error");
    }
  };

  const handleCopy = async () => {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(preparedText);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 border-t border-border/60 py-24 sm:py-32">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-12">
        <div>
          <p className="eyebrow">{copy.contact.eyebrow}</p>
          <h2 className="mt-5 max-w-lg font-display text-5xl leading-[0.96] tracking-[-0.05em] text-foreground sm:text-6xl">
            {copy.contact.title}
          </h2>
          <p className="mt-6 max-w-md text-base leading-7 text-muted-foreground">{copy.contact.description}</p>
          <section aria-labelledby="direct-contact" className="mt-8 max-w-md rounded-3xl border border-border bg-card p-5 sm:p-6">
            <h3 id="direct-contact" className="font-display text-2xl tracking-tight">{copy.nav.contact}</h3>
            <address className="mt-3 divide-y divide-border/60 not-italic">
              <a className={contactLink} href="mailto:info@sgdigitalengineering.com">
                <Mail aria-hidden="true" className="size-4 shrink-0 text-primary" />
                <span className="[overflow-wrap:anywhere]">info@sgdigitalengineering.com</span>
              </a>
              <a className={contactLink} href="tel:+34606064795">
                <Phone aria-hidden="true" className="size-4 shrink-0 text-primary" />
                +34 606 064 795
              </a>
              <a className={contactLink} href="https://wa.me/34606064795" target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden="true" className="size-4 shrink-0 text-primary" />
                {language === "es" ? "También disponible por WhatsApp" : "Also available on WhatsApp"}
              </a>
            </address>
          </section>
          <div className="mt-8 flex max-w-md gap-3 rounded-2xl border border-primary/25 bg-primary/5 p-4 text-sm leading-6 text-muted-foreground">
            <Mail className="mt-1 h-4 w-4 shrink-0 text-primary" />
            <p>{deliveryEnabled ? (language === "es" ? "Tu consulta se enviará de forma segura por correo electrónico." : "Your enquiry will be sent securely by email.") : copy.contact.backendNotice}</p>
          </div>
          <p className="mt-6 flex max-w-md items-start gap-2 text-xs leading-5 text-muted-foreground">
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
            <a href="#privacy" className="underline underline-offset-4" onClick={() => document.getElementById("privacy")?.setAttribute("open", "")}>
              {copy.contact.privacy}
            </a>
          </p>
        </div>

        <div className="rounded-[2rem] border border-border bg-card p-6 sm:p-8 lg:p-10">
          <form noValidate onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-foreground">{copy.contact.name}</label>
                <Input id="contact-name" name="name" autoComplete="name" value={form.name} onChange={(event) => updateField("name", event.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined} className="h-12 rounded-xl border-border bg-background/60 px-4 text-sm" />
                {errors.name && <p id="contact-name-error" className="mt-2 text-xs text-destructive">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-foreground">{copy.contact.email}</label>
                <Input id="contact-email" name="email" type="email" autoComplete="email" value={form.email} onChange={(event) => updateField("email", event.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined} className="h-12 rounded-xl border-border bg-background/60 px-4 text-sm" />
                {errors.email && <p id="contact-email-error" className="mt-2 text-xs text-destructive">{errors.email}</p>}
              </div>
            </div>
            <div>
              <label htmlFor="contact-company" className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-foreground">
                {copy.contact.company} <span className="font-normal normal-case tracking-normal text-muted-foreground">({copy.contact.optional})</span>
              </label>
              <Input id="contact-company" name="company" autoComplete="organization" value={form.company} onChange={(event) => updateField("company", event.target.value)} aria-invalid={Boolean(errors.company)} aria-describedby={errors.company ? "contact-company-error" : undefined} className="h-12 rounded-xl border-border bg-background/60 px-4 text-sm" />
              {errors.company && <p id="contact-company-error" className="mt-2 text-xs text-destructive">{errors.company}</p>}
            </div>
            <div>
              <label htmlFor="contact-message" className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-foreground">{copy.contact.message}</label>
              <Textarea id="contact-message" name="message" rows={6} value={form.message} onChange={(event) => updateField("message", event.target.value)} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error" : undefined} className="min-h-36 resize-y rounded-xl border-border bg-background/60 px-4 py-3 text-sm leading-6" />
              {errors.message && <p id="contact-message-error" className="mt-2 text-xs text-destructive">{errors.message}</p>}
            </div>
            <div className="absolute -left-[9999px]" aria-hidden="true"><label htmlFor="contact-website">Leave empty</label><input id="contact-website" type="text" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} /></div>
            <Button type="submit" size="lg" disabled={sendState === "sending"} className="w-full rounded-full px-5">
              {sendState === "sending" ? (language === "es" ? "Enviando…" : "Sending…") : deliveryEnabled ? (language === "es" ? "Enviar consulta" : "Send enquiry") : copy.contact.prepare}
              <Clipboard />
            </Button>
          </form>

          {preparedText && (
            <div className="mt-7 rounded-2xl border border-primary/35 bg-primary/5 p-5" role="status" aria-live="polite">
              <div className="flex items-start gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <h3 className="text-sm font-semibold text-foreground">{sendState === "sent" ? (language === "es" ? "Consulta enviada" : "Enquiry sent") : copy.contact.readyTitle}</h3>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">{sendState === "sent" ? (language === "es" ? "Gracias. Hemos recibido tu consulta." : "Thank you. Your enquiry has been sent.") : sendState === "error" ? (language === "es" ? "No hemos podido enviar tu consulta. Copia el texto para conservarlo." : "Delivery failed. Copy your enquiry so it is not lost.") : copy.contact.readyDescription}</p>
                </div>
              </div>
              <pre className="mt-5 max-h-64 overflow-auto whitespace-pre-wrap rounded-xl border border-border/70 bg-background/60 p-4 font-body text-xs leading-5 text-foreground">{preparedText}</pre>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button type="button" variant="secondary" onClick={handleCopy} className="rounded-full">
                  {copyState === "copied" ? <Check /> : <Clipboard />}
                  {copyState === "copied" ? copy.contact.copied : copy.contact.copy}
                </Button>
                <Button type="button" variant="ghost" onClick={() => { setPreparedText(""); setCopyState("idle"); }} className="rounded-full">
                  <Pencil />
                  {copy.contact.clear}
                </Button>
              </div>
              {copyState === "error" && <p className="mt-3 text-xs text-destructive">{copy.contact.copyFailed}</p>}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}