import { useState } from "react";
import TabGroup from "@/components/dashboard/TabGroup";
import InventoryFilterBar from "@/components/dashboard/inventory/InventoryFilterBar";
import AllInOneTab from "@/components/dashboard/inventory/AllInOneTab";
import ShopwiseAnalysisTab from "@/components/dashboard/inventory/ShopwiseAnalysisTab";
import ItemwiseAnalysisTab from "@/components/dashboard/inventory/ItemwiseAnalysisTab";
import LiveStockPositionTab from "@/components/dashboard/inventory/LiveStockPositionTab";
import ExcessStockTab from "@/components/dashboard/inventory/ExcessStockTab";

const tabs = [
  { id: "all-in-one", label: "All In One" },
  { id: "shopwise", label: "Shopwise Analysis" },
  { id: "itemwise", label: "Itemwise Analysis" },
  { id: "live-stock", label: "Live Stock Position" },
  { id: "excess-stock", label: "Excess Stock" },
];

const Inventory = () => {
  const [activeTab, setActiveTab] = useState("all-in-one");

  return (
    <div className="space-y-5 animate-fade-in-up">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span>Perceiva</span>
        <span>/</span>
        <span className="text-foreground font-medium">Inventory & Stock Analytics</span>
      </div>

      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold text-foreground tracking-tight">Inventory & Stock Analytics</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Complete inventory intelligence — ageing analysis, price buckets, and live stock position.
        </p>
      </div>

      {/* Filter Bar */}
      <InventoryFilterBar />

      {/* Tabs */}
      <TabGroup tabs={tabs} defaultTab="all-in-one" onChange={setActiveTab} />

      {/* Tab Content */}
      <div className="mt-2">
        {activeTab === "all-in-one" && <AllInOneTab />}
        {activeTab === "shopwise" && <ShopwiseAnalysisTab />}
        {activeTab === "itemwise" && <ItemwiseAnalysisTab />}
        {activeTab === "live-stock" && <LiveStockPositionTab />}
        {activeTab === "excess-stock" && <ExcessStockTab />}
      </div>
    </div>
  );
};

export default Inventory;
