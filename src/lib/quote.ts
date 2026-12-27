import {
  serviceDefinitions,
  type ServiceDefinition,
  type ServiceId,
  type SiteCopy,
} from "./site-content";

export type Estimate = {
  oneOff: number;
  monthly: number;
  hasCustom: boolean;
};

export function calculateEstimate(selectedIds: ServiceId[]): Estimate {
  const selected = serviceDefinitions.filter((service) => selectedIds.includes(service.id));

  return selected.reduce<Estimate>(
    (estimate, service) => {
      if (service.priceKind === "monthly") {
        estimate.monthly += service.price;
      } else if (service.priceKind === "from") {
        estimate.oneOff += service.price;
      } else {
        estimate.hasCustom = true;
      }
      return estimate;
    },
    { oneOff: 0, monthly: 0, hasCustom: false },
  );
}

export function formatEuro(amount: number): string {
  return `€${amount.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
}

export function servicePriceLabel(service: ServiceDefinition, copy: SiteCopy["services"]): string {
  if (service.priceKind === "custom") return copy.custom;
  if (service.priceKind === "monthly") return `${formatEuro(service.price)}/${copy.month}`;
  return `${copy.from} ${formatEuro(service.price)}`;
}