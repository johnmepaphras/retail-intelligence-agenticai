import { User, Users, Building2, Database, Bell, MessageSquare, Palette, ScrollText, SwitchCamera } from "lucide-react";
import { cn } from "@/lib/utils";

export type SettingsSection =
  | "profile"
  | "users"
  | "hierarchy"
  | "integrations"
  | "alerts"
  | "whatsapp"
  | "appearance"
  | "audit"
  | "demo-switch";

interface SettingsSidebarProps {
  active: SettingsSection;
  onChange: (section: SettingsSection) => void;
}

const sections: { id: SettingsSection; label: string; icon: React.ElementType }[] = [
  { id: "profile", label: "My Profile", icon: User },
  { id: "users", label: "Users & Roles", icon: Users },
  { id: "hierarchy", label: "Store Hierarchy", icon: Building2 },
  { id: "integrations", label: "Data & Integrations", icon: Database },
  { id: "alerts", label: "Alert Configuration", icon: Bell },
  { id: "whatsapp", label: "WhatsApp Setup", icon: MessageSquare },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "audit", label: "Audit Log", icon: ScrollText },
  { id: "demo-switch", label: "Switch Persona", icon: SwitchCamera },
];

const SettingsSidebar = ({ active, onChange }: SettingsSidebarProps) => {
  return (
    <aside className="w-full lg:w-56 shrink-0 border-r border-border bg-card rounded-l-xl">
      <div className="p-4 border-b border-border">
        <h2 className="text-sm font-semibold text-foreground tracking-wide uppercase">Settings</h2>
      </div>
      <nav className="py-2">
        {sections.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onChange(id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium transition-colors text-left",
              active === id
                ? "bg-accent/10 text-accent border-r-2 border-accent"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span className="truncate">{label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
};

export default SettingsSidebar;
