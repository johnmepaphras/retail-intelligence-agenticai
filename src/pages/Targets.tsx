import { useState } from "react";
import TabGroup from "@/components/dashboard/TabGroup";
import SetTargetsTab from "@/components/dashboard/targets/SetTargetsTab";
import IncentiveSlabsTab from "@/components/dashboard/targets/IncentiveSlabsTab";

const tabs = [
  { id: "set", label: "Set Targets" },
  { id: "view", label: "View Targets" },
  { id: "slabs", label: "Incentive Slabs" },
  { id: "audit", label: "Audit Trail" },
];

const Targets = () => {
  const [activeTab, setActiveTab] = useState("set");

  return (
    <div className="space-y-6 animate-fade-in-up pb-10">
      {/* Breadcrumb & Title */}
      <div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
          <span>Perceiva</span>
          <span>/</span>
          <span className="text-foreground font-medium">Target Management</span>
        </div>
        <h1 className="text-2xl font-bold text-foreground tracking-tight">Target Management — Configuration</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Set and distribute sales targets, configure dimensions, and define incentive slabs.
        </p>
      </div>

      {/* Tabs */}
      <TabGroup tabs={tabs} defaultTab="set" onChange={setActiveTab} />

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === "set" && <SetTargetsTab />}
        {activeTab === "slabs" && <IncentiveSlabsTab />}
        {activeTab === "view" && (
          <div className="p-6 bg-card border border-border rounded-xl">
            <h2 className="text-lg font-semibold mb-2">View Targets</h2>
            <p className="text-muted-foreground text-sm">Target overview and tracking will be displayed here.</p>
          </div>
        )}
        {activeTab === "audit" && (
          <div className="p-6 bg-card border border-border rounded-xl">
            <h2 className="text-lg font-semibold mb-2">Audit Trail</h2>
            <p className="text-muted-foreground text-sm">Historical record of target revisions and approvals.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Targets;
