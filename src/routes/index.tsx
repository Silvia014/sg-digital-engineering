import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/site/home-page";
import { LanguageProvider } from "@/components/site/language-provider";
import { serviceDefinitions, siteCopy } from "@/lib/site-content";

const url = "https://sgdigitalengineering.com/";
const name = "SG Digital Engineering";
const title = "SG Digital Engineering — Web development, automation & revenue management";
const description =
  "SG Digital Engineering builds websites, online stores and custom apps, connects systems through APIs and offers AI automation, analytics and revenue management.";

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": url + "#organization",
  name,
  url,
  description,
  knowsLanguage: ["en", "es"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: serviceDefinitions.map(({ id }) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: siteCopy.en.services.items[id].title },
    })),
  },
};

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: url }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(organization) }],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:url", content: url },
      { property: "og:site_name", content: name },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_US" },
      { property: "og:locale:alternate", content: "es_ES" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <LanguageProvider>
      <HomePage />
    </LanguageProvider>
  );
}