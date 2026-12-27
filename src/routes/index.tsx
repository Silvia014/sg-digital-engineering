import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/site/home-page";
import { LanguageProvider } from "@/components/site/language-provider";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SG Digital Engineering — Websites, products & AI" },
      {
        name: "description",
        content:
          "Independent digital engineering by Silvia Guerra: websites, ecommerce, tailored apps, AI, automation, integrations and analytics with personalised project proposals.",
      },
      { property: "og:title", content: "SG Digital Engineering — Websites, products & AI" },
      {
        property: "og:description",
        content:
          "Digital experiences shaped around business goals, thoughtful design and precise technology. Explore services, selected work and tailored solutions.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://sgdigitalengineering.com/" },
      { property: "og:locale", content: "en_US" },
      { property: "og:locale:alternate", content: "es_ES" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "SG Digital Engineering — Websites, products & AI" },
      {
        name: "twitter:description",
        content: "Independent digital engineering by Silvia Guerra, from websites and ecommerce to AI and connected systems.",
      },
    ],
    links: [{ rel: "canonical", href: "https://sgdigitalengineering.com/" }],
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