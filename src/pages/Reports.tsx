import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Eye, Download, Loader2, Plus, Zap, Activity, Shield, BarChart3, GitCompare, Check } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import ScheduledReportsTab from "../components/dashboard/reports/ScheduledReportsTab";
import OnDemandExportTab from "../components/dashboard/reports/OnDemandExportTab";
import BrandReportsTab from "../components/dashboard/reports/BrandReportsTab";

const ReportHistoryTab = () => {
    const historyData = [
        { file: "Sales_MTD_Feb2026.pdf", generated: "2 min ago", size: "1.2MB", status: "done" },
        { file: "Stock_Ageing_Report.xlsx", generated: "Yesterday", size: "345KB", status: "done" },
        { file: "National_Target_Review.csv", generated: "3 days ago", size: "120KB", status: "done" },
    ];
    
    return (
        <div className="bg-card border border-border rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-foreground">Report History</h3>
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead className="bg-muted/50 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground border-b border-border">
                        <tr>
                            <th className="px-4 py-3">File</th>
                            <th className="px-4 py-3">Generated</th>
                            <th className="px-4 py-3">Size</th>
                            <th className="px-4 py-3 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {historyData.map((item, i) => (
                            <tr key={i} className="hover:bg-muted/20 transition-colors">
                                <td className="px-4 py-3 font-medium text-foreground">{item.file}</td>
                                <td className="px-4 py-3 text-muted-foreground">{item.generated}</td>
                                <td className="px-4 py-3 text-muted-foreground">{item.size}</td>
                                <td className="px-4 py-3 text-right">
                                    <Button variant="outline" size="sm" className="text-accent border-accent/30 text-accent hover:bg-accent/10 h-8 text-xs gap-1">
                                        <Download className="w-3.5 h-3.5" /> Download
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

const Reports = () => {
  const [activeTab, setActiveTab] = useState("scheduled");

  const tabs = [
    { id: "scheduled", label: "Scheduled Reports" },
    { id: "ondemand", label: "On-Demand Export" },
    { id: "brand", label: "Brand Reports" },
    { id: "history", label: "Report History" },
  ];

  return (
    <div className="space-y-6 animate-fade-in-up pb-10">
      {/* Page Header */}
      <div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
          <span>Perceiva</span>
          <span>/</span>
          <span className="text-foreground font-medium">Reports & Export Centre</span>
        </div>
        <h1 className="text-2xl font-bold text-foreground tracking-tight">Reports</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Scheduled reports, on-demand exports, and brand partner intelligence
        </p>
      </div>

      {/* Tabs */}
      <div className="w-full">
        <div className="flex border-b border-border">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-3 px-6 text-sm font-semibold transition-colors relative ${
                activeTab === tab.id
                  ? "text-accent"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="mt-2">
        {activeTab === "scheduled" && <ScheduledReportsTab />}
        {activeTab === "ondemand" && <OnDemandExportTab />}
        {activeTab === "brand" && <BrandReportsTab />}
        {activeTab === "history" && <ReportHistoryTab />}
      </div>
    </div>
  );
};

export default Reports;
