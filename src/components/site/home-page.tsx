import { useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  Check,
  Globe2,
  ShoppingBag,
  Smartphone,
  Sparkles,
  TrendingUp,
  Workflow,
  type LucideIcon,
} from "lucide-react";

import { caseStudyIds, serviceDefinitions, type CaseStudyId, type ServiceIcon } from "@/lib/site-content";
import { useLanguage } from "./language-provider";
import { OrbitalHero } from "./orbital-hero";
import { QuoteEstimator } from "./quote-estimator";
import { ContactSection } from "./contact-section";
import { SiteHeader } from "./site-header";

const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  globe: Globe2,
  commerce: ShoppingBag,
  apps: Smartphone,
  automation: Workflow,
  analytics: BarChart3,
  revenue: TrendingUp,
};

function ServicesSection() {
  const { copy } = useLanguage();

  return (
    <section id="services" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="eyebrow">{copy.services.eyebrow}</p>
            <h2 className="mt-5 max-w-xl font-display text-5xl leading-[0.96] tracking-[-0.05em] text-foreground sm:text-6xl">
              {copy.services.title}
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-muted-foreground lg:justify-self-end">{copy.services.description}</p>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {serviceDefinitions.map((service, index) => {
            const Icon = serviceIcons[service.icon];
            const serviceCopy = copy.services.items[service.id];
            return (
              <article key={service.id} className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 transition duration-500 hover:-translate-y-1 hover:border-primary/45 hover:shadow-[0_20px_60px_-30px_var(--primary)] sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <span className="font-mono text-[0.65rem] tracking-[0.16em] text-muted-foreground/70">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-7 font-display text-3xl tracking-[-0.035em] text-foreground">{serviceCopy.title}</h3>
                <p className="mt-3 min-h-12 text-sm leading-6 text-muted-foreground">{serviceCopy.description}</p>

              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const caseLinks: Record<CaseStudyId, { label: string; url: string }[]> = {
  twilio: [],
  priceChecker: [],
  brasaland: [{ label: "Website", url: "https://brasaland.site" }, { label: "ERP", url: "https://erp.brasaland.site/login" }],
  veneno: [{ label: "Website", url: "https://venenotattoothegallery.com" }],
  threeDesign: [{ label: "Website", url: "https://www.3designagency.es" }, { label: "Login", url: "https://www.3designagency.es/login" }],
  hospitality: [{ label: "Aibo Solutions", url: "https://aibosolutions.com" }],
};

function WorkSection() {
  const { copy } = useLanguage();

  return (
    <section id="work" className="scroll-mt-24 border-t border-border/60 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="eyebrow">{copy.work.eyebrow}</p>
          <h2 className="mt-5 font-display text-5xl leading-[0.96] tracking-[-0.05em] text-foreground sm:text-6xl">{copy.work.title}</h2>
          <p className="mt-6 text-base leading-7 text-muted-foreground">{copy.work.description}</p>
        </div>
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {caseStudyIds.map((id, index) => {
            const item = copy.work.items[id];
            return (
              <article key={id} className={`group rounded-3xl border border-border bg-card p-6 transition duration-500 hover:border-primary/45 sm:p-8 ${id === "brasaland" || id === "hospitality" ? "lg:col-span-2" : ""}`}>
                <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
                  <div className="max-w-xl">
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-primary">{item.category}</p>
                    <h3 className="mt-4 font-display text-4xl tracking-[-0.045em] text-foreground sm:text-5xl">{item.title}</h3>
                    <p className="mt-5 text-sm leading-7 text-muted-foreground">{item.description}</p>
                  </div>
                  <div className="case-visual relative h-36 w-full shrink-0 overflow-hidden rounded-2xl border border-primary/15 bg-background/70 sm:w-40" aria-hidden="true">
                    <span className="absolute bottom-3 left-4 font-display text-7xl italic leading-none text-primary/20">{String(index + 1).padStart(2, "0")}</span>
                    <span className="absolute right-5 top-5 h-3 w-3 rounded-full bg-primary shadow-[0_0_22px_var(--primary)]" />
                    <span className="absolute right-8 top-8 h-20 w-20 rounded-full border border-primary/30" />
                    <span className="absolute right-12 top-12 h-12 w-12 rounded-full border border-primary/20" />
                  </div>
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-border/70 pt-5">
                  <span className="mr-2 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">{copy.work.scopeLabel}</span>
                  {item.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-border bg-background/50 px-3 py-1 text-[0.65rem] text-muted-foreground">{tag}</span>
                  ))}
                </div>
                {caseLinks[id].length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-3">
                    {caseLinks[id].map((link) => (
                      <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="rounded-full border border-primary/40 px-4 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary/10">{link.label} ↗</a>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  const { copy } = useLanguage();

  return (
    <section id="about" className="scroll-mt-24 border-t border-border/60 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div className="relative overflow-hidden rounded-[2rem] border border-primary/20 bg-surface p-8 sm:p-10">
            <div className="absolute -bottom-16 -right-16 h-56 w-56 rounded-full border border-primary/20" aria-hidden="true" />
            <div className="absolute -bottom-8 -right-8 h-40 w-40 rounded-full border border-primary/15" aria-hidden="true" />
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-primary/50 bg-background font-display text-4xl italic text-primary shadow-[0_0_60px_-20px_var(--primary)]">SG</div>
            <p className="relative mt-10 font-display text-4xl italic tracking-[-0.04em] text-foreground">SG Digital Engineering</p>
            <div className="relative mt-8 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-2 text-xs text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              {copy.about.training}
            </div>
          </div>
          <div>
            <p className="eyebrow">{copy.about.eyebrow}</p>
            <h2 className="mt-5 max-w-2xl font-display text-5xl leading-[0.96] tracking-[-0.05em] text-foreground sm:text-6xl">{copy.about.title}</h2>
            <p className="mt-7 max-w-2xl text-base leading-8 text-muted-foreground">{copy.about.description}</p>
            <div className="mt-10 grid gap-7 sm:grid-cols-3">
              {copy.about.principles.map((principle) => (
                <div key={principle.title} className="border-t border-primary/35 pt-4">
                  <h3 className="text-sm font-semibold text-foreground">{principle.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{principle.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  const { copy } = useLanguage();

  return (
    <section className="border-t border-border/60 py-24 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">{copy.process.eyebrow}</p>
            <h2 className="mt-5 font-display text-4xl tracking-[-0.045em] text-foreground sm:text-5xl">{copy.process.title}</h2>
          </div>
          <Check className="hidden h-8 w-8 text-primary sm:block" strokeWidth={1} />
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {copy.process.steps.map((step) => (
            <div key={step.number} className="rounded-3xl border border-border bg-card/60 p-6 sm:p-7">
              <span className="font-mono text-xs tracking-[0.18em] text-primary">{step.number}</span>
              <h3 className="mt-8 font-display text-3xl italic tracking-[-0.035em] text-foreground">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  const { copy } = useLanguage();

  return (
    <footer className="border-t border-border/60 py-10">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <a href="#top" className="flex items-center gap-3 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/50 bg-card font-display text-sm italic text-primary">SG</span>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-foreground">SG Digital Engineering</span>
          </a>
          <a href="#top" className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring">
            {copy.footer.backToTop}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
        <div className="flex flex-col gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{copy.footer.tagline}</p>
        </div>
        <details id="privacy" className="scroll-mt-24 text-sm text-muted-foreground">
          <summary className="cursor-pointer font-semibold text-foreground hover:text-primary">{copy.footer.privacy}</summary>
          <div className="mt-4 max-w-3xl space-y-4 leading-6">
            {copy.footer.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <a className="inline-block underline" href="https://www.aepd.es/">Agencia Española de Protección de Datos</a>
          </div>
        </details>
      </div>
    </footer>
  );
}

export function HomePage() {
  const [inquiryPrefill, setInquiryPrefill] = useState("");

  const handleUseEstimate = (message: string) => {
    setInquiryPrefill(message);
    const contact = document.getElementById("contact");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    contact?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <SiteHeader />
      <main>
        <OrbitalHero />
        <ServicesSection />
        <QuoteEstimator onUseEstimate={handleUseEstimate} />
        <WorkSection />
        <AboutSection />
        <ProcessSection />
        <ContactSection prefill={inquiryPrefill} />
      </main>
      <SiteFooter />
    </div>
  );
}