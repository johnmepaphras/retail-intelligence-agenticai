import { AlertCircle, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const StockIntelligencePanel = () => {
  return (
    <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden flex flex-col">
      <div className="p-4 border-b border-border bg-muted/20">
        <h3 className="font-bold text-lg text-foreground">National Stock Intelligence</h3>
      </div>
      
      <div className="flex flex-col h-full">
        {/* Critical */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 border-b border-border bg-danger/5">
          <div className="flex items-start gap-3">
            <div className="mt-1 bg-danger/20 p-1.5 rounded-full">
              <AlertCircle className="w-5 h-5 text-danger" />
            </div>
            <div>
              <h4 className="font-bold text-foreground flex items-center gap-2 text-base">
                Critical Stock Concerns
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-danger/10 text-danger uppercase tracking-wider">Ageing &gt;90 days</span>
              </h4>
              <p className="text-sm text-foreground/80 mt-1">
                <span className="font-bold text-danger">₹8.4 Cr</span> across 23 stores
              </p>
            </div>
          </div>
          <Button variant="outline" size="sm" className="shrink-0 border-danger/30 text-danger hover:bg-danger/10 hover:text-danger">
            View & Act
          </Button>
        </div>

        {/* Moderate */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 border-b border-border bg-warning/5">
          <div className="flex items-start gap-3">
            <div className="mt-1 bg-warning/20 p-1.5 rounded-full">
              <AlertTriangle className="w-5 h-5 text-warning" />
            </div>
            <div>
              <h4 className="font-bold text-foreground flex items-center gap-2 text-base">
                Moderate Concerns
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-warning/10 text-warning uppercase tracking-wider">Ageing 30-90 days</span>
              </h4>
              <p className="text-sm text-foreground/80 mt-1">
                <span className="font-bold text-warning-foreground">₹14.2 Cr</span>
              </p>
            </div>
          </div>
          <Button variant="outline" size="sm" className="shrink-0 border-warning/30 text-warning-foreground hover:bg-warning/10 hover:text-warning-foreground">
            Review
          </Button>
        </div>

        {/* Healthy */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-success/5 flex-1">
          <div className="flex items-start gap-3">
            <div className="mt-1 bg-success/20 p-1.5 rounded-full">
              <CheckCircle2 className="w-5 h-5 text-success" />
            </div>
            <div>
              <h4 className="font-bold text-foreground flex items-center gap-2 text-base">
                Healthy Stock
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-success/10 text-success uppercase tracking-wider">Sold within 30 days</span>
              </h4>
              <p className="text-sm text-foreground/80 mt-1">
                <span className="font-bold text-success">₹30.2 Cr</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StockIntelligencePanel;
