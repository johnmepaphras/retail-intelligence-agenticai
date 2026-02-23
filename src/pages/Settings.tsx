import { useState } from "react";
import SettingsSidebar, { type SettingsSection } from "@/components/settings/SettingsSidebar";
import MyProfileSection from "@/components/settings/MyProfileSection";
import UsersRolesSection from "@/components/settings/UsersRolesSection";
import StoreHierarchySection from "@/components/settings/StoreHierarchySection";
import DataIntegrationsSection from "@/components/settings/DataIntegrationsSection";
import AlertConfigSection from "@/components/settings/AlertConfigSection";
import WhatsAppSetupSection from "@/components/settings/WhatsAppSetupSection";
import AppearanceSection from "@/components/settings/AppearanceSection";
import AuditLogSection from "@/components/settings/AuditLogSection";
import DemoSwitchSection from "@/components/settings/DemoSwitchSection";

const sectionComponents: Record<SettingsSection, React.FC> = {
  profile: MyProfileSection,
  users: UsersRolesSection,
  hierarchy: StoreHierarchySection,
  integrations: DataIntegrationsSection,
  alerts: AlertConfigSection,
  whatsapp: WhatsAppSetupSection,
  appearance: AppearanceSection,
  audit: AuditLogSection,
  "demo-switch": DemoSwitchSection,
};

const Settings = () => {
  const [active, setActive] = useState<SettingsSection>("profile");
  const ActiveComponent = sectionComponents[active];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings & Administration</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your organization, integrations, and preferences</p>
      </div>

      <div className="flex flex-col lg:flex-row min-h-[600px] rounded-xl border border-border bg-card overflow-hidden">
        <SettingsSidebar active={active} onChange={setActive} />
        <div className="flex-1 p-6 overflow-y-auto">
          <ActiveComponent />
        </div>
      </div>
    </div>
  );
};

export default Settings;
