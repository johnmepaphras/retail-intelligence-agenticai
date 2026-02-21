import { useState } from "react";
import { Filter, X, Calendar, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FilterOption {
  label: string;
  value: string;
}

interface FilterConfig {
  id: string;
  label: string;
  options: FilterOption[];
  multiple?: boolean;
}

interface FilterBarProps {
  filters: FilterConfig[];
  onApply?: (values: Record<string, string[]>) => void;
  onReset?: () => void;
}

const FilterBar = ({ filters, onApply, onReset }: FilterBarProps) => {
  const [expanded, setExpanded] = useState(false);
  const [values, setValues] = useState<Record<string, string[]>>({});

  const handleToggle = (filterId: string, value: string) => {
    setValues((prev) => {
      const current = prev[filterId] || [];
      const next = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      return { ...prev, [filterId]: next };
    });
  };

  const activeCount = Object.values(values).flat().length;

  return (
    <div className="rounded-xl border border-border bg-card">
      <button
        onClick={() => setExpanded((p) => !p)}
        className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-foreground hover:bg-muted/30 transition-colors"
      >
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <span>Filters</span>
          {activeCount > 0 && (
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-accent text-accent-foreground text-xs font-semibold">
              {activeCount}
            </span>
          )}
        </div>
        <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform ${expanded ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-border"
          >
            <div className="p-4 flex flex-wrap gap-4">
              {filters.map((filter) => (
                <div key={filter.id} className="min-w-[150px]">
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">{filter.label}</label>
                  <div className="flex flex-wrap gap-1.5">
                    {filter.options.map((opt) => {
                      const active = (values[filter.id] || []).includes(opt.value);
                      return (
                        <button
                          key={opt.value}
                          onClick={() => handleToggle(filter.id, opt.value)}
                          className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors ${
                            active
                              ? "bg-accent text-accent-foreground border-accent"
                              : "bg-card text-muted-foreground border-border hover:border-accent/50"
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 px-4 pb-3">
              <button
                onClick={() => onApply?.(values)}
                className="px-4 py-1.5 rounded-lg bg-accent text-accent-foreground text-xs font-semibold hover:opacity-90 transition-opacity"
              >
                Apply Filters
              </button>
              <button
                onClick={() => {
                  setValues({});
                  onReset?.();
                }}
                className="px-4 py-1.5 rounded-lg border border-border text-xs font-medium text-muted-foreground hover:bg-muted transition-colors"
              >
                Reset
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FilterBar;