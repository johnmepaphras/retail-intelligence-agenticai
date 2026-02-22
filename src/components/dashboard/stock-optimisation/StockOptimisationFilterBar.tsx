import { useState } from "react";
import { motion } from "framer-motion";
import { Filter, ChevronDown, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

const dropdownFilters = [
  { id: "fromStoreCode", label: "From Store Code", options: ["All", "S001", "S002", "S003"] },
  { id: "toStoreName", label: "To Store Name", options: ["All", "Erode IV", "Chennai", "Salem I"] },
  { id: "toStoreCode", label: "To Store Code", options: ["All", "S004", "S005", "S006"] },
  { id: "modelNo", label: "Model No", options: ["All", "iPhone 16-128GB", "Y400/8/128GB5G", "N130"] },
  { id: "brand", label: "Brand", options: ["All", "Samsung", "Apple", "Vivo"] },
  { id: "demandDays", label: "Demand Days", options: ["All", "<15 Days", "15-30 Days", ">30 Days"] },
  { id: "transferStatus", label: "Transfer Status", options: ["All", "Pending", "Approved", "ERP Submitted", "Completed"] },
];

interface Props {
  onApply?: () => void;
}

const StockOptimisationFilterBar = ({ onApply }: Props) => {
  const [expanded, setExpanded] = useState(false);
  const [filterValues, setFilterValues] = useState<Record<string, string>>({});

  return (
    <div className="rounded-xl border border-border bg-card sticky top-16 z-20">
      {/* Collapsed bar */}
      <div className="flex flex-wrap items-center gap-2 px-4 py-3">
        <div className="flex-1">
          <span className="text-sm font-medium text-muted-foreground">Transfer Recommendations Filters</span>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="text-xs h-7 gap-1"
          onClick={() => setExpanded(!expanded)}
        >
          <Filter className="h-3.5 w-3.5" />
          {expanded ? "Hide Filters" : "Show Filters"}
          <ChevronDown className={`h-3 w-3 transition-transform ${expanded ? "rotate-180" : ""}`} />
        </Button>
      </div>

      {/* Expanded filters */}
      {expanded && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="border-t border-border px-4 py-3"
        >
          <div className="flex flex-wrap gap-3">
            {dropdownFilters.map((f) => (
              <div key={f.id} className="min-w-[120px]">
                <label className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-1 block">{f.label}</label>
                <select
                  className="h-8 text-xs rounded-md border border-input bg-background px-2 w-full text-foreground"
                  value={filterValues[f.id] || "All"}
                  onChange={(e) => setFilterValues({ ...filterValues, [f.id]: e.target.value })}
                >
                  {f.options.map((o) => (<option key={o} value={o}>{o}</option>))}
                </select>
              </div>
            ))}
          </div>
          <div className="flex gap-2 mt-4 pt-4 border-t border-border">
            <Button size="sm" className="text-xs h-7 bg-accent text-accent-foreground hover:bg-accent/90" onClick={onApply}>
              Apply Filter
            </Button>
            <Button size="sm" variant="ghost" className="text-xs h-7 gap-1" onClick={() => setFilterValues({})}>
              <RotateCcw className="h-3 w-3" /> Reset All
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default StockOptimisationFilterBar;
