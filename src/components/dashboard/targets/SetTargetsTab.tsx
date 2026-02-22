import { useState } from "react";
import { Check, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import HierarchyVisualiser from "./HierarchyVisualiser";

const categories = ["Mobile", "Accessories", "Insurance", "Laptop", "Smart Watches", "AC", "Television"];
const brands = ["Samsung", "Apple", "Vivo", "Oppo", "Xiaomi", "Sub-total"];

const stores = [
  { name: "Coimbatore Saibaba Colony", suggested: "₹4.2L", override: "4.2", pct: "23%" },
  { name: "Tirupur Harvey Road", suggested: "₹3.8L", override: "3.8", pct: "21%" },
  { name: "Salem I", suggested: "₹3.5L", override: "3.5", pct: "19%" },
  { name: "Erode IV", suggested: "₹3.2L", override: "3.2", pct: "17%" },
  { name: "Madurai Anna Nagar", suggested: "₹3.7L", override: "3.7", pct: "20%" },
];

const SetTargetsTab = () => {
  const [targetMode, setTargetMode] = useState<"overall" | "category">("category");
  const [financeTarget, setFinanceTarget] = useState("65");
  const [isPublished, setIsPublished] = useState(false);

  return (
    <div className="space-y-8 animate-fade-in-up">
      <HierarchyVisualiser />

      {/* Step 1: Select Scope */}
      <div className="bg-card border border-border rounded-xl p-6">
        <h2 className="text-lg font-bold text-foreground mb-4">Step 1 — Select Scope</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1 block">Period</label>
            <select className="h-10 text-sm rounded-md border border-input bg-background px-3 w-full text-foreground">
              <option>Feb 2026</option>
              <option>Mar 2026</option>
              <option>Apr 2026</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1 block">Level</label>
            <select className="h-10 text-sm rounded-md border border-input bg-background px-3 w-full text-foreground">
              <option>Store</option>
              <option>ASM</option>
              <option>RSM</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1 block">Target Type</label>
            <select className="h-10 text-sm rounded-md border border-input bg-background px-3 w-full text-foreground">
              <option>Revenue</option>
              <option>Quantity</option>
              <option>Both</option>
            </select>
          </div>
        </div>
      </div>

      {/* Step 2: Configure Dimensions */}
      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-foreground">Step 2 — Configure Dimensions</h2>
          <div className="flex bg-muted/50 rounded-lg p-1">
            <button 
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${targetMode === "overall" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}
              onClick={() => setTargetMode("overall")}
            >
              Set overall target
            </button>
            <button 
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${targetMode === "category" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}
              onClick={() => setTargetMode("category")}
            >
              Set by Category + Brand
            </button>
          </div>
        </div>

        {targetMode === "category" && (
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr>
                  <th className="p-2 border border-border bg-muted/50 text-left font-semibold text-muted-foreground text-xs uppercase tracking-wider min-w-[120px]">Category</th>
                  {brands.map(brand => (
                    <th key={brand} className="p-2 border border-border bg-muted/50 text-center font-semibold text-muted-foreground text-xs uppercase tracking-wider min-w-[100px]">{brand}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {categories.map(category => (
                  <tr key={category}>
                    <td className="p-2 border border-border font-medium text-foreground bg-muted/10">{category}</td>
                    {brands.map(brand => (
                      <td key={`${category}-${brand}`} className="p-1 border border-border">
                        <div className="relative">
                          <span className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground text-xs">₹</span>
                          <input 
                            type="text" 
                            className="w-full h-8 pl-6 pr-2 text-right text-sm bg-transparent border-none focus:ring-1 focus:ring-accent rounded transition-shadow" 
                            placeholder="0.0"
                            disabled={brand === "Sub-total"}
                          />
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-4 pt-4 border-t border-border flex items-center gap-4">
          <label className="text-sm font-semibold text-foreground whitespace-nowrap">Finance Target %</label>
          <div className="relative w-32">
            <input 
              type="text" 
              value={financeTarget}
              onChange={(e) => setFinanceTarget(e.target.value)}
              className="w-full h-10 pr-8 pl-3 text-right text-sm border border-input rounded-md bg-background focus:ring-1 focus:ring-accent transition-shadow" 
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">%</span>
          </div>
        </div>
      </div>

      {/* Step 3: Distribute to Stores */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="p-6 border-b border-border">
          <h2 className="text-lg font-bold text-foreground">Step 3 — Distribute to Stores</h2>
          <p className="text-sm text-muted-foreground mt-1">Suggested targets auto-filled from last year's performance distribution</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-6 py-3">Store Name</th>
                <th className="px-6 py-3">Suggested Target (LY Based)</th>
                <th className="px-6 py-3">Manual Override Input</th>
                <th className="px-6 py-3">% of Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {stores.map((store, i) => (
                <tr key={i} className="hover:bg-muted/20 transition-colors">
                  <td className="px-6 py-4 font-medium text-foreground">{store.name}</td>
                  <td className="px-6 py-4 text-muted-foreground">{store.suggested}</td>
                  <td className="px-6 py-4">
                    <div className="relative w-32">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">₹</span>
                      <input 
                        type="text" 
                        defaultValue={store.override}
                        className="w-full h-9 pl-8 pr-8 text-right text-sm border border-input rounded-md bg-background focus:ring-1 focus:ring-accent transition-shadow font-medium" 
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">L</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{store.pct}</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-muted/20 border-t-2 border-border">
              <tr>
                <td colSpan={2} className="px-6 py-4 font-bold text-right">Running Total:</td>
                <td colSpan={2} className="px-6 py-4 font-bold text-foreground flex items-center gap-2">
                  Total: ₹18.4L / Budget: ₹18.4L
                  <Check className="w-4 h-4 text-success" />
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Step 4: Review & Confirm */}
      <div className="bg-card border border-border rounded-xl p-6">
        <h2 className="text-lg font-bold text-foreground mb-4">Step 4 — Review & Confirm</h2>
        
        <div className="bg-muted/30 rounded-lg p-4 mb-6 border border-border/50">
          <p className="text-sm font-medium mb-2">Summary of Targets Set:</p>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Total Revenue Target: ₹18.4L across 5 stores</li>
            <li>• Dimension: Category + Brand breakdown</li>
            <li>• Finance Attachment Target: 65%</li>
          </ul>
        </div>

        {isPublished && (
          <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 mb-6 animate-fade-in-up">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-accent text-sm">Targets Published Successfully</h4>
                <p className="text-sm text-foreground/80 mt-1">Publishing will notify all store managers and ASMs of their targets. This action can be revised once before month end.</p>
                
                <div className="mt-4 p-3 bg-card border border-border/50 rounded-md">
                  <p className="text-sm font-medium text-foreground mb-2">Monthly target of ₹18.4L will be broken down as:</p>
                  <div className="flex gap-4 text-sm text-muted-foreground font-mono">
                    <span>Week 1: ₹3.8L</span>|
                    <span>Week 2: ₹4.1L</span>|
                    <span>Week 3: ₹5.2L</span>|
                    <span>Week 4: ₹5.3L</span>
                  </div>
                  <p className="text-xs text-muted-foreground italic mt-2">(Based on last year's weekly distribution pattern)</p>
                  <button className="text-accent text-sm font-medium hover:underline mt-2">View Daily Breakdown ▼</button>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="flex gap-4 justify-end">
          <Button variant="outline" className="min-w-[140px]">Save as Draft</Button>
          <Button 
            className="bg-accent text-accent-foreground hover:bg-accent/90 min-w-[140px]"
            onClick={() => setIsPublished(true)}
            disabled={isPublished}
          >
            {isPublished ? "Published" : "Publish Targets"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SetTargetsTab;
