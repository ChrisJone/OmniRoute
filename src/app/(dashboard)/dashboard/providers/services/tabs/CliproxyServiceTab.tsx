"use client";

import { useTranslations } from "next-intl";
import { ServiceStatusCard } from "../components/ServiceStatusCard";
import { ServiceLifecycleButtons } from "../components/ServiceLifecycleButtons";
import { ServiceLogsPanel } from "../components/ServiceLogsPanel";
import { CliproxyModelMappingEditor } from "../components/CliproxyModelMappingEditor";
import { AutoStartToggle } from "../components/AutoStartToggle";
import { CliproxyConnectionPanel } from "../components/CliproxyConnectionPanel";

const NAME = "cliproxy";

export function CliproxyServiceTab() {
  const t = useTranslations("embeddedServicesPage");
  return (
    <div className="space-y-4">
      <ServiceStatusCard name={NAME} />
      <ServiceLifecycleButtons name={NAME} />
      <AutoStartToggle name={NAME} description={t("autoStartCliproxy")} />
      <CliproxyConnectionPanel />
      <CliproxyModelMappingEditor />
      <ServiceLogsPanel name={NAME} />
    </div>
  );
}
