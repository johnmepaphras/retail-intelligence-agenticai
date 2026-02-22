import { useState } from "react";
import TabGroup from "@/components/dashboard/TabGroup";
import SalesFilterBar from "@/components/dashboard/sales/SalesFilterBar";
import PeriodAnalysisTab from "@/components/dashboard/sales/PeriodAnalysisTab";
import PlaceAnalysisTab from "@/components/dashboard/sales/PlaceAnalysisTab";
import PeriodComparisonTab from "@/components/dashboard/sales/PeriodComparisonTab";

const tabs = [
  { id: "period", label: "Period Analysis" },
  { id: "place", label: "Place Analysis" },
  { id: "comparison", label: "Period Comparison" },
];

const SalesAnalytics = () => {
  const [activeTab, setActiveTab] = useState("period");

  return (
    <div className="space-y-5 animate-fade-in-up">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span>Perceiva</span>
        <span>/</span>
        <span className="text-foreground font-medium">Sales Analytics — All In One</span>
      </div>

      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold text-foreground tracking-tight">Sales Analytics</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Multi-dimensional sales analysis across periods, geographies, and segments
        </p>
      </div>

      {/* Filter Bar */}
      <SalesFilterBar />

      {/* Tabs */}
      <TabGroup tabs={tabs} defaultTab="period" onChange={setActiveTab} />

      {/* Tab Content */}
      <div className="mt-2">
        {activeTab === "period" && <PeriodAnalysisTab />}
        {activeTab === "place" && <PlaceAnalysisTab />}
        {activeTab === "comparison" && <PeriodComparisonTab />}
      </div>
    </div>
  );
};

export default SalesAnalytics;
