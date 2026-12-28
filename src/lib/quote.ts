import { serviceDefinitions, type ServiceId, type SiteCopy } from "./site-content";

export function proposalMessage(copy: SiteCopy, selected: ServiceId[]) {
  const services = serviceDefinitions
    .filter(({ id }) => selected.includes(id))
    .map(({ id }) => "• " + copy.services.items[id].title);
  return [copy.estimator.messageIntro, "", ...services].join("\n");
}
