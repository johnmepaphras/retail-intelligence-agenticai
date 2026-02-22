import { useState } from "react";
import { motion } from "framer-motion";
import { Filter, ChevronDown, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

const dropdownFilters = [
  { id: "division", label: "Division", options: ["All", "Mobile", "Accessories", "Tablets", "IT Product"] },
  { id: "brand", label: "Brand", options: ["All", "Samsung", "Apple", "Vivo", "Oppo", "Xiaomi"] },
  { id: "product", label: "Product", options: ["All", "Smartphone", "Smartwatch", "Laptop"] },
  { id: "modelNo", label: "Model No", options: ["All", "Galaxy S25", "iPhone 16", "Y400"] },
  { id: "itemDesc", label: "Item Desc", options: ["All", "128GB", "256GB"] },
  { id: "city", label: "City", options: ["All", "Chennai", "Coimbatore", "Madurai", "Tirupur", "Salem"] },
  { id: "branch", label: "Branch", options: ["All", "RS Puram", "Saibaba Colony", "Gandhipuram"] },
  { id: "asm", label: "ASM", options: ["All", "Priya Sharma", "Amit Verma", "Deepa R"] },
  { id: "ageBucket", label: "Age Bucket", options: ["All", "<1 month", "1-3 months", ">3 months"] },
  { id: "priceBucket", label: "Price Bucket", options: ["All", "0-3000", "3001-5000", ">5000"] },
];

interface Props {
  onApply?: () => void;
}

const InventoryFilterBar = ({ onApply }: Props) => {
  const [expanded, setExpanded] = useState(false);
  const [filterValues, setFilterValues] = useState<Record<string, string>>({});

  return (
    <div className="rounded-xl border border-border bg-card sticky top-16 z-20">
      {/* Collapsed bar */}
      <div className="flex flex-wrap items-center gap-2 px-4 py-3">
        <div className="flex-1">
          <span className="text-sm font-medium text-muted-foreground">Global Stock Filters</span>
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

export default InventoryFilterBar;
