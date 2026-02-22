import { useState } from "react";
import KPICard from "@/components/dashboard/KPICard";
import TabGroup from "@/components/dashboard/TabGroup";
import StockOptimisationFilterBar from "@/components/dashboard/stock-optimisation/StockOptimisationFilterBar";
import ExcessSummaryPanel from "@/components/dashboard/stock-optimisation/ExcessSummaryPanel";
import ProcurementSummaryPanel from "@/components/dashboard/stock-optimisation/ProcurementSummaryPanel";
import StoreLevelDetail from "@/components/dashboard/stock-optimisation/StoreLevelDetail";
import TransferRecommendationCard from "@/components/dashboard/stock-optimisation/TransferRecommendationCard";
import TransferHistoryTab from "@/components/dashboard/stock-optimisation/TransferHistoryTab";
import { Button } from "@/components/ui/button";

const tabs = [
  { id: "recommendations", label: "AI Recommendations" },
  { id: "history", label: "Transfer History" },
];

const mockRecommendations = [
  {
    id: "rec1",
    modelName: "iPhone 16-128GB",
    brand: "Apple",
    fromCode: "S003",
    fromName: "Tirupur Harvey Road",
    toCode: "S004",
    toName: "Erode IV",
    optQty: 43,
    demandDays: 14,
    excessSource: 68,
    demandDest: 50,
    reasoning: "This model has been idle at Tirupur Harvey Road for 34 days. Erode IV has sold 18 units of this model this month with 0 in stock.",
  },
  {
    id: "rec2",
    modelName: "N130",
    brand: "Nokia",
    fromCode: "S002",
    fromName: "Salem I",
    toCode: "S005",
    toName: "Madurai Anna Nagar",
    optQty: 120,
    demandDays: 21,
    excessSource: 184,
    demandDest: 150,
    reasoning: "High excess stock detected in Salem I. Reallocating to Madurai Anna Nagar will meet projected demand for the upcoming festival season.",
  },
];

const StockOptimisation = () => {
  const [activeTab, setActiveTab] = useState("recommendations");
  const [selectedModelId, setSelectedModelId] = useState<string | null>(null);
  const [selectedRecommendations, setSelectedRecommendations] = useState<Set<string>>(new Set());

  const handleToggleSelect = (id: string) => {
    const newSelected = new Set(selectedRecommendations);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedRecommendations(newSelected);
  };

  const handleBulkApprove = () => {
    // Logic for bulk approval goes here
    console.log("Bulk approving:", Array.from(selectedRecommendations));
  };

  return (
    <div className="space-y-6 animate-fade-in-up pb-10">
      {/* Breadcrumb & Title */}
      <div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
          <span>Perceiva</span>
          <span>/</span>
          <span className="text-foreground font-medium">Stock Optimisation Engine</span>
        </div>
        <h1 className="text-2xl font-bold text-foreground tracking-tight">Stock Optimisation Engine</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Turn AI recommendations into ERP actions. AI-generated store-to-store transfer recommendations.
        </p>
      </div>

      {/* Filter Bar */}
      <StockOptimisationFilterBar />

      {/* KPI Row (Teal Theme) */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="rounded-xl border border-accent/30 bg-accent/5 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent mb-1">Optimization Qty</p>
          <p className="text-2xl font-bold text-accent">3,886 <span className="text-sm font-normal">units</span></p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Excess Stock</p>
          <p className="text-2xl font-bold text-foreground">2,832 <span className="text-sm font-normal">units</span></p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Total Demand</p>
          <p className="text-2xl font-bold text-foreground">9,416 <span className="text-sm font-normal">units</span></p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Yet to Procure</p>
          <p className="text-2xl font-bold text-foreground">5,530 <span className="text-sm font-normal">units</span></p>
        </div>
        <div className="rounded-xl border border-warning/30 bg-warning/5 p-5 cursor-pointer hover:bg-warning/10 transition-colors">
          <p className="text-xs font-semibold uppercase tracking-wider text-warning-foreground mb-1">Pending Approvals</p>
          <p className="text-2xl font-bold text-warning">12 <span className="text-sm font-normal">requests</span></p>
        </div>
      </div>

      {/* Tabs */}
      <TabGroup tabs={tabs} defaultTab="recommendations" onChange={setActiveTab} />

      {activeTab === "recommendations" && (
        <div className="space-y-8 animate-fade-in-up">
          {/* Main Panels (Side by Side) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[400px]">
            <ExcessSummaryPanel
              selectedModelId={selectedModelId}
              onSelectModel={setSelectedModelId}
            />
            <ProcurementSummaryPanel
              selectedModelId={selectedModelId}
            />
          </div>

          {/* Store Level Detail */}
          <StoreLevelDetail selectedModelId={selectedModelId} />

          {/* Transfer Recommendation Cards */}
          <div className="pt-8 border-t border-border">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-foreground tracking-tight">AI Transfer Recommendations</h2>
                <p className="text-sm text-muted-foreground mt-1">Review and approve suggested store-to-store transfers.</p>
              </div>
              
              {selectedRecommendations.size > 0 && (
                <Button 
                  onClick={handleBulkApprove}
                  className="bg-accent text-accent-foreground shadow-sm hover:bg-accent/90"
                >
                  Approve Selected ({selectedRecommendations.size})
                </Button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-6">
              {mockRecommendations.map((rec) => (
                <TransferRecommendationCard
                  key={rec.id}
                  {...rec}
                  selected={selectedRecommendations.has(rec.id)}
                  onToggleSelect={handleToggleSelect}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "history" && (
        <TransferHistoryTab />
      )}
    </div>
  );
};

export default StockOptimisation;
