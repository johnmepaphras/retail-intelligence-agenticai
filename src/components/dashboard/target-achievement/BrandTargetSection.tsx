import { useState } from "react";
import { ChevronDown, ChevronUp, Sparkles, ArrowRight } from "lucide-react";
import DataTable from "@/components/dashboard/DataTable";

const brandData = [
  { brand: "Samsung", target: "₹5.2L", achieved: "₹4.1L", gap: "₹1.1L", insight: "3 stores in cluster have Samsung headroom", status: "warning" },
  { brand: "Apple", target: "₹3.8L", achieved: "₹3.6L", gap: "₹0.2L", insight: "On track — need 2 more units", status: "success" },
];

const BrandTargetSection = () => {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="bg-card border border-border rounded-xl shadow-sm mt-6 overflow-hidden">
      {/* Header (Expandable) */}
      <div 
        className="flex items-center justify-between p-5 bg-muted/20 cursor-pointer hover:bg-muted/30 transition-colors border-b border-border"
        onClick={() => setExpanded(!expanded)}
      >
        <h3 className="font-bold text-lg text-foreground">Brand Target Achievement</h3>
        {expanded ? <ChevronUp className="w-5 h-5 text-muted-foreground" /> : <ChevronDown className="w-5 h-5 text-muted-foreground" />}
      </div>

      {/* Content */}
      {expanded && (
        <div className="p-0 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-6 py-4">Brand</th>
                <th className="px-6 py-4">Brand Target</th>
                <th className="px-6 py-4">Achieved</th>
                <th className="px-6 py-4">Gap</th>
                <th className="px-6 py-4">AI Insight</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {brandData.map((row, i) => (
                <tr key={i} className="hover:bg-muted/20 transition-colors">
                  <td className="px-6 py-4 font-bold text-foreground text-base">{row.brand}</td>
                  <td className="px-6 py-4">{row.target}</td>
                  <td className="px-6 py-4 text-accent font-medium">{row.achieved}</td>
                  <td className={`px-6 py-4 font-bold ${row.status === 'warning' ? 'text-warning' : 'text-success'}`}>{row.gap}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-start gap-2 bg-accent/5 p-2 rounded-lg border border-accent/10">
                      <Sparkles className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span className="text-xs text-foreground/80 italic">"{row.insight}"</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-xs font-medium text-accent hover:underline inline-flex items-center gap-1 group whitespace-nowrap">
                      View AI Recommendation
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default BrandTargetSection;
