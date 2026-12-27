import { useMemo, useState } from "react";
import { ArrowUpRight, Check, RotateCcw, SlidersHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";
import { calculateEstimate, formatEuro, servicePriceLabel } from "@/lib/quote";
import { serviceDefinitions, type ServiceId } from "@/lib/site-content";
import { useLanguage } from "./language-provider";

export function QuoteEstimator({ onUseEstimate }: { onUseEstimate: (message: string) => void }) {
  const { copy } = useLanguage();
  const [selectedIds, setSelectedIds] = useState<ServiceId[]>(["websites"]);
  const estimate = calculateEstimate(selectedIds);
  const selectedServices = serviceDefinitions.filter((service) => selectedIds.includes(service.id));

  const inquiryMessage = useMemo(() => {
    const lines = selectedServices.map(
      (service) => `• ${copy.services.items[service.id].title}: ${servicePriceLabel(service, copy.services)}`,
    );
    const totalLine = estimate.oneOff > 0 ? `${copy.estimator.messageTotal}: ${formatEuro(estimate.oneOff)}` : "";
    const monthlyLine = estimate.monthly > 0 ? `${copy.estimator.messageMonthly}: ${formatEuro(estimate.monthly)}/${copy.services.month}` : "";
    const customLine = estimate.hasCustom ? copy.estimator.messageCustom : "";

    return [copy.estimator.messageIntro, "", ...lines, totalLine, monthlyLine, customLine, "", copy.estimator.disclaimer]
      .filter((line) => line.length > 0)
      .join("\n");
  }, [copy, estimate.hasCustom, estimate.monthly, estimate.oneOff, selectedServices]);

  const toggleService = (id: ServiceId) => {
    setSelectedIds((current) =>
      current.includes(id) ? current.filter((selectedId) => selectedId !== id) : [...current, id],
    );
  };

  return (
    <section id="estimator" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="overflow-hidden rounded-[2rem] border border-primary/20 bg-surface">
          <div className="grid lg:grid-cols-[0.88fr_1.12fr]">
            <div className="relative overflow-hidden border-b border-primary/15 p-7 sm:p-10 lg:border-b-0 lg:border-r lg:p-12">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
              <div className="relative">
                <p className="eyebrow flex items-center gap-2">
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  {copy.estimator.eyebrow}
                </p>
                <h2 className="mt-5 max-w-md font-display text-4xl leading-[0.98] tracking-[-0.045em] text-foreground sm:text-5xl">
                  {copy.estimator.title}
                </h2>
                <p className="mt-5 max-w-md text-sm leading-6 text-muted-foreground">{copy.estimator.description}</p>
                <div className="mt-10 rounded-2xl border border-border/80 bg-background/50 p-5" aria-live="polite">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{copy.estimator.selected}</p>
                  <p className="mt-2 text-sm text-foreground">{selectedServices.length} / {serviceDefinitions.length}</p>
                  <div className="mt-6 border-t border-border/70 pt-5">
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{copy.estimator.startingTotal}</p>
                    <p className="mt-2 font-display text-5xl tracking-[-0.06em] text-primary">
                      {estimate.oneOff > 0 ? formatEuro(estimate.oneOff) : "—"}
                    </p>
                    {estimate.monthly > 0 && (
                      <p className="mt-2 text-sm text-foreground">
                        {copy.estimator.monthly}: <span className="font-semibold text-primary">{formatEuro(estimate.monthly)}/{copy.services.month}</span>
                      </p>
                    )}
                    {estimate.hasCustom && <p className="mt-3 text-xs leading-5 text-muted-foreground">{copy.estimator.customNote}</p>}
                    {selectedServices.length === 0 && <p className="mt-3 text-sm text-muted-foreground">{copy.estimator.empty}</p>}
                  </div>
                </div>
                <p className="mt-5 text-xs leading-5 text-muted-foreground">{copy.estimator.disclaimer}</p>
              </div>
            </div>

            <div className="p-7 sm:p-10 lg:p-12">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm font-semibold text-foreground">{copy.estimator.selectHint}</p>
                <button type="button" onClick={() => setSelectedIds([])} className="inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring">
                  <RotateCcw className="h-3.5 w-3.5" />
                  {copy.estimator.clear}
                </button>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {serviceDefinitions.map((service) => {
                  const selected = selectedIds.includes(service.id);
                  const serviceCopy = copy.services.items[service.id];
                  return (
                    <button
                      key={service.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleService(service.id)}
                      className={`group rounded-2xl border p-4 text-left transition duration-300 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring ${
                        selected ? "border-primary/70 bg-primary/10" : "border-border bg-background/40 hover:border-primary/40 hover:bg-background/70"
                      }`}
                    >
                      <span className="flex items-start justify-between gap-3">
                        <span className="text-sm font-semibold text-foreground">{serviceCopy.title}</span>
                        <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${selected ? "border-primary bg-primary text-primary-foreground" : "border-border text-transparent group-hover:border-primary/50"}`}>
                          <Check className="h-3 w-3" />
                        </span>
                      </span>
                      <span className="mt-2 block text-xs text-muted-foreground">{servicePriceLabel(service, copy.services)}</span>
                    </button>
                  );
                })}
              </div>
              <Button type="button" size="lg" disabled={selectedServices.length === 0} onClick={() => onUseEstimate(inquiryMessage)} className="mt-7 w-full rounded-full px-5">
                {copy.estimator.useEstimate}
                <ArrowUpRight />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}