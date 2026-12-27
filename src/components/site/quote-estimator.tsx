import { useMemo, useState } from "react";
import { Check, RotateCcw, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { serviceDefinitions, type ServiceId } from "@/lib/site-content";
import { useLanguage } from "./language-provider";

export function QuoteEstimator({ onUseEstimate }: { onUseEstimate: (message: string) => void }) {
  const { copy } = useLanguage();
  const [selectedIds, setSelectedIds] = useState<ServiceId[]>([]);
  const selectedServices = serviceDefinitions.filter((service) => selectedIds.includes(service.id));
  const message = useMemo(() => [
    copy.estimator.messageIntro,
    "",
    ...selectedServices.map((service) => "• " + copy.services.items[service.id].title),
    "",
    copy.estimator.disclaimer,
  ].join("\n"), [copy, selectedServices]);
  const toggle = (id: ServiceId) => setSelectedIds(current => current.includes(id) ? current.filter(x => x !== id) : [...current, id]);
  return (
    <section id="estimator" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="overflow-hidden rounded-[2rem] border border-primary/20 bg-surface">
          <div className="grid lg:grid-cols-[0.88fr_1.12fr]">
            <div className="relative overflow-hidden border-b border-primary/15 p-7 sm:p-10 lg:border-b-0 lg:border-r lg:p-12">
              <p className="eyebrow flex items-center gap-2"><SlidersHorizontal className="h-3.5 w-3.5" />{copy.estimator.eyebrow}</p>
              <h2 className="mt-5 font-display text-4xl leading-tight text-foreground sm:text-5xl">{copy.estimator.title}</h2>
              <p className="mt-5 text-sm leading-7 text-muted-foreground">{copy.estimator.description}</p>
              <p className="mt-8 rounded-2xl border border-primary/25 bg-primary/5 p-5 text-sm text-foreground">{copy.estimator.disclaimer}</p>
            </div>
            <div className="p-7 sm:p-10 lg:p-12">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm font-semibold text-foreground">{copy.estimator.selectHint}</p>
                <button type="button" onClick={() => setSelectedIds([])} className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"><RotateCcw className="h-3.5 w-3.5" />{copy.estimator.clear}</button>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {serviceDefinitions.map((service) => {
                  const selected = selectedIds.includes(service.id);
                  return <button key={service.id} type="button" aria-pressed={selected} onClick={() => toggle(service.id)}
                    className={`group rounded-2xl border p-4 text-left transition focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring ${selected ? "border-primary/70 bg-primary/10" : "border-border bg-background/40 hover:border-primary/40"}`}>
                    <span className="flex items-center justify-between gap-3"><span className="text-sm font-semibold text-foreground">{copy.services.items[service.id].title}</span>
                      <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${selected ? "border-primary bg-primary text-primary-foreground" : "border-border text-transparent"}`}><Check className="h-3 w-3" /></span></span>
                  </button>;
                })}
              </div>
              <Button type="button" size="lg" disabled={selectedServices.length === 0} onClick={() => onUseEstimate(message)} className="mt-7 w-full rounded-full px-5">{copy.estimator.useEstimate}</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
