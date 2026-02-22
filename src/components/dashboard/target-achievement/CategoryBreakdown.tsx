import { AlertTriangle, Check } from "lucide-react";
import { motion } from "framer-motion";

const categoryData = [
  { name: "Mobile", pct: 76, value: "₹9.8L", target: "₹12.9L", status: "none" },
  { name: "Accessories", pct: 44, value: "₹1.1L", target: "₹2.5L", status: "warning" },
  { name: "Insurance", pct: 91, value: "₹0.8L", target: "₹0.9L", status: "success" },
  { name: "Finance Att", pct: 68, value: "68%", target: "75%", status: "warning" },
];

const getStatusIcon = (status: string) => {
  if (status === "warning") return <AlertTriangle className="w-4 h-4 text-warning" />;
  if (status === "success") return <Check className="w-4 h-4 text-success" />;
  return <div className="w-4 h-4" />; // placeholder
};

const getBarColor = (pct: number) => {
  if (pct < 70) return "bg-danger";
  if (pct < 90) return "bg-warning";
  return "bg-success";
};

const CategoryBreakdown = () => {
  return (
    <div className="bg-card border border-border rounded-xl p-5 shadow-sm h-full flex flex-col">
      <h3 className="font-bold text-lg text-foreground mb-4">Category Breakdown</h3>
      
      <div className="space-y-4 flex-1 flex flex-col justify-center">
        {categoryData.map((cat, i) => (
          <div key={cat.name} className="flex items-center gap-3 w-full">
            {/* Label */}
            <div className="w-24 shrink-0 font-medium text-sm text-foreground">
              {cat.name}
            </div>
            
            {/* Progress Bar Area */}
            <div className="flex-1 flex items-center gap-3">
              <div className="flex-1 h-3 rounded-full bg-muted/50 overflow-hidden relative shadow-inner">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(cat.pct, 100)}%` }}
                  transition={{ duration: 1, delay: i * 0.1 }}
                  className={`absolute top-0 left-0 h-full rounded-full ${getBarColor(cat.pct)}`} 
                />
              </div>
              <div className="w-10 text-right font-bold text-sm text-foreground">
                {cat.pct}%
              </div>
            </div>

            {/* Values & Icon Area */}
            <div className="w-28 shrink-0 flex justify-between items-center text-xs text-muted-foreground tabular-nums tracking-tight">
              <span>{cat.value} / {cat.target}</span>
              {getStatusIcon(cat.status)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryBreakdown;
