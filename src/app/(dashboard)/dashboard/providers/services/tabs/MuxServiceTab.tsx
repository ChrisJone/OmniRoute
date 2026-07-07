"use client";

import { useTranslations } from "next-intl";
import { ServiceStatusCard } from "../components/ServiceStatusCard";
import { ServiceLifecycleButtons } from "../components/ServiceLifecycleButtons";
import { ServiceLogsPanel } from "../components/ServiceLogsPanel";
import { AutoStartToggle } from "../components/AutoStartToggle";

const NAME = "mux";

export function MuxServiceTab() {
  const t = useTranslations("embeddedServicesPage");
  return (
    <div className="space-y-4">
      <ServiceStatusCard name={NAME} />
      <ServiceLifecycleButtons name={NAME} />
      <AutoStartToggle name={NAME} description={t("autoStartMux")} />
      <ServiceLogsPanel name={NAME} />
    </div>
  );
}
