import { useState } from "react";
import { CalendarIcon } from "lucide-react";

const dropdownFilters = [
  { id: "type", label: "By Type", options: ["Sales", "Stock", "Target", "AI"] },
  { id: "severity", label: "Severity", options: ["All", "Critical", "Warning", "Info", "Success"] },
];

const AlertsFilterBar = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [filterValues, setFilterValues] = useState<Record<string, string>>({
    type: "Sales",
    severity: "All",
  });

  return (
    <div className="rounded-xl border border-border bg-card sticky top-16 z-20 mb-6 flex flex-wrap items-center justify-between p-2">
      <div className="flex items-center gap-1">
        <button
          className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${activeTab === "all" ? "bg-accent/10 text-accent" : "text-muted-foreground hover:bg-muted"}`}
          onClick={() => setActiveTab("all")}
        >
          All Alerts
        </button>
        <button
          className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${activeTab === "unread" ? "bg-accent/10 text-accent" : "text-muted-foreground hover:bg-muted"}`}
          onClick={() => setActiveTab("unread")}
        >
          Unread
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {dropdownFilters.map((f) => (
           <div key={f.id} className="flex items-center gap-2 shrink-0 bg-muted/30 px-2 py-1 rounded-md border border-border">
             <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{f.label}:</label>
             <select
               className="h-7 text-xs bg-transparent text-foreground min-w-[80px] outline-none font-medium"
               value={filterValues[f.id] || "All"}
               onChange={(e) => setFilterValues({ ...filterValues, [f.id]: e.target.value })}
             >
               {f.options.map((o) => (<option key={o} value={o}>{o}</option>))}
             </select>
           </div>
        ))}
        <div className="flex items-center gap-2 shrink-0 bg-muted/30 px-3 py-1.5 rounded-md border border-border cursor-pointer hover:bg-muted/50 transition-colors">
          <CalendarIcon className="w-4 h-4 text-muted-foreground" />
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Date Range</span>
        </div>
      </div>
    </div>
  );
};

export default AlertsFilterBar;
