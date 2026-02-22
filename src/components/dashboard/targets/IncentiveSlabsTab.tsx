import { useState } from "react";
import { Button } from "@/components/ui/button";

const IncentiveSlabsTab = () => {
  const [band2, setBand2] = useState("2");
  const [band3, setBand3] = useState("3.5");
  const [band4, setBand4] = useState("5");

  return (
    <div className="bg-card border border-border rounded-xl p-6 max-w-4xl animate-fade-in-up">
      <h2 className="text-xl font-bold text-foreground mb-2">Configure Incentive Achievement Bands</h2>
      <p className="text-sm text-muted-foreground mb-8">Define the incentive payout percentages based on target achievement tiers.</p>

      {/* Visual Gradient Bar */}
      <div className="mb-10">
        <div className="h-6 rounded-full w-full flex overflow-hidden shadow-inner">
          <div className="bg-danger/80 h-full" style={{ width: "35%" }}></div>
          <div className="bg-warning/80 h-full" style={{ width: "25%" }}></div>
          <div className="bg-success/80 h-full" style={{ width: "25%" }}></div>
          <div className="bg-yellow-500/80 h-full flex-1"></div>
        </div>
        <div className="flex justify-between text-xs font-semibold text-muted-foreground mt-2 px-2">
          <span>0%</span>
          <span className="ml-[25%]">80%</span>
          <span className="ml-[15%]">100%</span>
          <span className="ml-[10%]">120%+</span>
        </div>
      </div>

      {/* Band Configuration Rows */}
      <div className="space-y-4 mb-8">
        {/* Band 1 */}
        <div className="flex items-center gap-4 p-4 rounded-lg bg-danger/5 border border-danger/20">
          <div className="w-3 h-3 rounded-full bg-danger shrink-0"></div>
          <div className="w-24 font-bold text-foreground">Band 1</div>
          <div className="flex-1 text-sm font-medium text-muted-foreground">0% — 79.9%</div>
          <div className="w-8 flex justify-center text-muted-foreground">→</div>
          <div className="flex-1 flex justify-end">
            <span className="text-sm font-medium text-muted-foreground px-3 py-2 bg-muted/50 rounded-md border border-border/50">No Incentive</span>
          </div>
        </div>

        {/* Band 2 */}
        <div className="flex items-center gap-4 p-4 rounded-lg bg-warning/5 border border-warning/20">
          <div className="w-3 h-3 rounded-full bg-warning shrink-0"></div>
          <div className="w-24 font-bold text-foreground">Band 2</div>
          <div className="flex-1 text-sm font-medium text-muted-foreground">80% — 99.9%</div>
          <div className="w-8 flex justify-center text-muted-foreground">→</div>
          <div className="flex-1 flex justify-end items-center gap-2">
            <div className="relative w-24">
              <input 
                type="text" 
                value={band2}
                onChange={(e) => setBand2(e.target.value)}
                className="w-full h-9 pr-8 pl-3 text-right text-sm border border-warning/30 rounded-md bg-background focus:ring-1 focus:ring-warning transition-shadow font-medium" 
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">%</span>
            </div>
            <span className="text-sm text-muted-foreground whitespace-nowrap">of achieved sales</span>
          </div>
        </div>

        {/* Band 3 */}
        <div className="flex items-center gap-4 p-4 rounded-lg bg-success/5 border border-success/20">
          <div className="w-3 h-3 rounded-full bg-success shrink-0"></div>
          <div className="w-24 font-bold text-foreground">Band 3</div>
          <div className="flex-1 text-sm font-medium text-muted-foreground">100% — 119.9%</div>
          <div className="w-8 flex justify-center text-muted-foreground">→</div>
          <div className="flex-1 flex justify-end items-center gap-2">
            <div className="relative w-24">
              <input 
                type="text" 
                value={band3}
                onChange={(e) => setBand3(e.target.value)}
                className="w-full h-9 pr-8 pl-3 text-right text-sm border border-success/30 rounded-md bg-background focus:ring-1 focus:ring-success transition-shadow font-medium" 
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">%</span>
            </div>
            <span className="text-sm text-muted-foreground whitespace-nowrap">of achieved sales</span>
          </div>
        </div>

        {/* Band 4 */}
        <div className="flex items-center gap-4 p-4 rounded-lg bg-yellow-500/5 border border-yellow-500/20">
          <div className="w-3 h-3 rounded-full bg-yellow-500 shrink-0"></div>
          <div className="w-24 font-bold text-foreground">Band 4</div>
          <div className="flex-1 text-sm font-medium text-muted-foreground">120%+</div>
          <div className="w-8 flex justify-center text-muted-foreground">→</div>
          <div className="flex-1 flex justify-end items-center gap-2">
            <div className="relative w-24">
              <input 
                type="text" 
                value={band4}
                onChange={(e) => setBand4(e.target.value)}
                className="w-full h-9 pr-8 pl-3 text-right text-sm border border-yellow-500/30 rounded-md bg-background focus:ring-1 focus:ring-yellow-500 transition-shadow font-medium" 
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">%</span>
            </div>
            <span className="text-sm text-muted-foreground whitespace-nowrap">of achieved sales</span>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <Button className="bg-accent text-accent-foreground hover:bg-accent/90 min-w-[200px]">
          Save Slab Configuration
        </Button>
      </div>
    </div>
  );
};

export default IncentiveSlabsTab;
