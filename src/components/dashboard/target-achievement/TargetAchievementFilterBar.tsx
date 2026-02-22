import { useState } from "react";
import { Filter, ChevronDown, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const dropdownFilters = [
  { id: "period", label: "Period", options: ["MTD", "YTD", "Last Month", "Q1"] },
  { id: "level", label: "Level", options: ["Store", "ASM", "RSM"] },
  { id: "city", label: "City", options: ["All", "Chennai", "Coimbatore", "Madurai", "Salem"] },
  { id: "branch", label: "Branch", options: ["All", "Saibaba Colony", "T-Nagar", "RS Puram"] },
  { id: "asm", label: "ASM", options: ["All", "Yuvaraj", "Priya", "Amit"] },
  { id: "brand", label: "Brand", options: ["All", "Samsung", "Apple", "Vivo", "Oppo"] },
  { id: "category", label: "Category", options: ["All", "Mobile", "Accessories", "Insurance"] },
];

const TargetAchievementFilterBar = () => {
  const [expanded, setExpanded] = useState(false);
  const [filterValues, setFilterValues] = useState<Record<string, string>>({
    period: "MTD",
    level: "Store",
  });

  return (
    <div className="rounded-xl border border-border bg-card sticky top-16 z-20">
      <div className="flex flex-wrap items-center gap-2 px-4 py-3">
        <div className="flex-1 flex gap-3 overflow-x-auto pb-1 scrollbar-hide items-center">
          {dropdownFilters.slice(0, 3).map((f) => (
             <div key={f.id} className="flex items-center gap-2 shrink-0">
               <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{f.label}:</label>
               <select
                 className="h-8 text-xs rounded-md border border-input bg-background px-2 py-1 text-foreground min-w-[100px] outline-none focus:ring-1 focus:ring-accent transition-shadow"
                 value={filterValues[f.id] || "All"}
                 onChange={(e) => setFilterValues({ ...filterValues, [f.id]: e.target.value })}
               >
                 {f.options.map((o) => (<option key={o} value={o}>{o}</option>))}
               </select>
             </div>
          ))}
        </div>
        <Button
          variant="outline"
          size="sm"
          className="text-xs h-8 gap-1 ml-2 shrink-0"
          onClick={() => setExpanded(!expanded)}
        >
          <Filter className="h-3.5 w-3.5" />
          {expanded ? "Less" : "More"} Filters
          <ChevronDown className={`h-3 w-3 transition-transform ${expanded ? "rotate-180" : ""}`} />
        </Button>
      </div>

      {expanded && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="border-t border-border px-4 py-3"
        >
          <div className="flex flex-wrap gap-4">
            {dropdownFilters.slice(3).map((f) => (
              <div key={f.id} className="min-w-[140px]">
                <label className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-1.5 block">{f.label}</label>
                <select
                  className="h-9 text-sm rounded-md border border-input bg-background px-2.5 w-full text-foreground outline-none focus:ring-1 focus:ring-accent transition-shadow"
                  value={filterValues[f.id] || "All"}
                  onChange={(e) => setFilterValues({ ...filterValues, [f.id]: e.target.value })}
                >
                  {f.options.map((o) => (<option key={o} value={o}>{o}</option>))}
                </select>
              </div>
            ))}
          </div>
          <div className="flex gap-2 mt-5 pt-4 border-t border-border">
            <Button size="sm" className="text-xs h-8 px-4 bg-accent text-accent-foreground hover:bg-accent/90">
              Apply Filters
            </Button>
            <Button size="sm" variant="ghost" className="text-xs h-8 px-3 gap-1.5 text-muted-foreground hover:text-foreground" onClick={() => setFilterValues({ period: "MTD", level: "Store" })}>
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default TargetAchievementFilterBar;
