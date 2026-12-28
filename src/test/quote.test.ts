import { describe, expect, it } from "vitest";
import { proposalMessage } from "@/lib/quote";
import { serviceDefinitions, siteCopy } from "@/lib/site-content";

describe.each(["en", "es"] as const)("Personalised proposals (%s)", (language) => {
  const copy = siteCopy[language];
  it("uses the same six services for proposals and capabilities", () => {
    expect(serviceDefinitions.map(({ id }) => id)).toEqual([
      "websites", "ecommerce", "apps", "automation", "analytics", "revenue",
    ]);
    expect(Object.keys(copy.services.items)).toEqual(serviceDefinitions.map(({ id }) => id));
  });

  it("includes only the selected services, once each, without estimates", () => {
    expect(proposalMessage(copy, ["revenue", "automation", "automation"])).toBe(
      [copy.estimator.messageIntro, "", "• " + copy.services.items.automation.title,
        "• " + copy.services.items.revenue.title].join("\n"),
    );
  });
});
