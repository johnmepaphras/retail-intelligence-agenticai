import { useState } from "react";
import DataTable from "@/components/dashboard/DataTable";
import { ChevronDown } from "lucide-react";

const topStores = [
  { store: "Coimbatore Saibaba Colony", city: "Coimbatore", ach: 94, mtd: "₹18.4L", ytd: "₹1.4 Cr" },
  { store: "Tirupur Harvey Road", city: "Tirupur", ach: 91, mtd: "₹15.2L", ytd: "₹1.2 Cr" },
  { store: "Salem I", city: "Salem", ach: 88, mtd: "₹14.5L", ytd: "₹1.1 Cr" },
  { store: "Madurai Anna Nagar", city: "Madurai", ach: 84, mtd: "₹16.8L", ytd: "₹1.3 Cr" },
  { store: "Erode IV", city: "Erode", ach: 81, mtd: "₹12.4L", ytd: "₹95L" },
];

const bottomStores = [
  { store: "Chennai T-Nagar", city: "Chennai", ach: 41, mtd: "₹9.2L", ytd: "₹65L" },
  { store: "Hosur Outer", city: "Hosur", ach: 46, mtd: "₹5.4L", ytd: "₹42L" },
  { store: "Vellore Central", city: "Vellore", ach: 52, mtd: "₹7.8L", ytd: "₹58L" },
  { store: "Trichy Bypass", city: "Trichy", ach: 55, mtd: "₹8.1L", ytd: "₹61L" },
  { store: "Chennai OMR", city: "Chennai", ach: 58, mtd: "₹11.2L", ytd: "₹88L" },
];

const TopBottomStores = () => {
  const [view, setView] = useState<"top" | "bottom">("top");

  return (
    <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden h-full flex flex-col">
      <div className="p-4 border-b border-border bg-muted/20 flex items-center justify-between">
        <h3 className="font-bold text-lg text-foreground">Store Performance</h3>
        <div className="relative">
          <select 
            className="appearance-none bg-background border border-border rounded-md pl-3 pr-8 py-1.5 text-sm font-semibold focus:outline-none focus:ring-1 focus:ring-accent"
            value={view}
            onChange={(e) => setView(e.target.value as "top" | "bottom")}
          >
            <option value="top">Top 10 Stores</option>
            <option value="bottom">Bottom 10 Stores</option>
          </select>
          <ChevronDown className="w-4 h-4 text-muted-foreground absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>
      
      <div className="flex-1 overflow-auto p-0">
        <DataTable
          data={view === "top" ? topStores : bottomStores}
          columns={[
            { key: "store", label: "Store" },
            { key: "city", label: "City" },
            { 
              key: "ach", 
              label: "Ach %",
              render: (val) => {
                const pct = val as number;
                let colorClass = "text-danger";
                if (pct >= 90) colorClass = "text-success";
                else if (pct >= 70) colorClass = "text-warning";
                return <span className={`font-bold ${colorClass}`}>{pct}%</span>;
              }
            },
            { key: "mtd", label: "MTD Sales" },
            { key: "ytd", label: "YTD Sales" },
          ]}
        />
      </div>
    </div>
  );
};

export default TopBottomStores;
