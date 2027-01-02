import { Mail, MessageCircle, Phone, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useLanguage } from "./language-provider";

type ContactSectionProps = {
  prefill?: string;
};

export function ContactSection({ prefill }: ContactSectionProps) {
  const { copy, language } = useLanguage();
  const contactLink = "flex min-h-11 items-center gap-3 rounded-md text-sm font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary sm:text-base";
  const whatsappUrl = "https://wa.me/34606064795?text=" + encodeURIComponent(prefill || copy.contact.whatsappMessage);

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
          <p className="mt-6 flex max-w-md items-start gap-2 text-xs leading-5 text-muted-foreground">
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
            <a href="#privacy" className="underline underline-offset-4" onClick={() => document.getElementById("privacy")?.setAttribute("open", "")}>
              {copy.contact.privacy}
            </a>
          </p>
        </div>

        <div className="flex flex-col justify-center rounded-[2rem] border border-border bg-card p-6 sm:p-8 lg:p-10">
          <span className="mb-6 flex size-14 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
            <MessageCircle aria-hidden="true" className="size-7" />
          </span>
          <h3 className="font-display text-4xl tracking-tight text-foreground">{copy.contact.whatsappTitle}</h3>
          <p className="mt-4 text-base leading-7 text-muted-foreground">{copy.contact.whatsappDescription}</p>
          {prefill && (
            <p className="mt-6 whitespace-pre-wrap rounded-xl border border-border bg-background/60 p-4 text-sm leading-6 text-foreground">{prefill}</p>
          )}
          <Button asChild size="lg" className="mt-7 w-full rounded-full px-5">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden="true" />
              {copy.contact.whatsappAction}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
