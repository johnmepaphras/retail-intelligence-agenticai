import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Eye, Send, RefreshCw, Trash2, ChevronDown, Check } from "lucide-react";

const BrandReportsTab = () => {
  const [selectedBrand, setSelectedBrand] = useState("Samsung");
  const [selectedPeriod, setSelectedPeriod] = useState("February 2026");
  const [selectedMetrics, setSelectedMetrics] = useState(["Sales Performance", "Stock Status", "YoY Growth", "Store Rankings"]);
  
  const handleMetricToggle = (metric: string) => {
    setSelectedMetrics(prev => 
        prev.includes(metric) ? prev.filter(m => m !== metric) : [...prev, metric]
    );
  };

  return (
    <div className="space-y-6 bg-card border border-border rounded-xl p-6 shadow-sm animate-fade-in-up">
      <h3 className="text-xl font-bold text-foreground">Generate Brand Partner Report</h3>
      <p className="text-sm text-muted-foreground">Generate customized reports for sharing with brand representatives.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-b pb-4 border-border">
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1 block">Brand Selector</label>
          <div className="relative">
            <select 
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm appearance-none focus:ring-1 focus:ring-accent"
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
            >
              <option>Samsung</option>
              <option>Apple</option>
              <option>Vivo</option>
              <option>Oppo</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          </div>
        </div>
        
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1 block">Period</label>
          <div className="relative">
            <select 
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm appearance-none focus:ring-1 focus:ring-accent"
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
            >
              <option>February 2026</option>
              <option>January 2026</option>
              <option>Q4 2025</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          </div>
        </div>

        <div className="md:col-span-3">
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1 block">Include Data Sections</label>
          <div className="flex flex-wrap gap-3 mt-1">
            {["Sales Performance", "Stock Status", "YoY Growth", "Store Rankings"].map(metric => (
              <Button 
                key={metric} 
                variant={selectedMetrics.includes(metric) ? "default" : "outline"}
                size="sm"
                className={`text-xs h-8 px-3 ${selectedMetrics.includes(metric) ? 'bg-accent text-accent-foreground hover:bg-accent/90' : 'hover:bg-muted/50'}`}
                onClick={() => handleMetricToggle(metric)}
              >
                {metric}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Branding & Preview */}
      <div className="flex flex-col md:flex-row gap-6 pt-4 border-b pb-6 border-border">
        <div className="flex-1 space-y-3">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1 block">Branding</label>
            <div className="flex items-center gap-3 p-3 rounded-lg border border-border bg-muted/20">
                <span className="text-sm font-medium">Perceiva + Samsung logos co-branded</span>
            </div>
        </div>
        <div className="md:w-[200px] border border-border rounded-lg p-2 bg-background shadow-inner flex flex-col items-center">
            <p className="text-xs text-muted-foreground mb-1">Report Cover Preview</p>
            <div className="w-full h-20 bg-gray-200 flex items-center justify-center rounded-md border border-gray-400">
                <span className="text-xs text-gray-500">Thumbnail Placeholder</span>
            </div>
        </div>
      </div>
      
      {/* Actions */}
      <div className="flex justify-end gap-3 pt-2">
        <Button variant="outline" className="gap-2 border-border/50 text-accent hover:bg-accent/10">
            <Eye className="w-4 h-4" /> Generate PDF
        </Button>
        <Button className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
            <Send className="w-4 h-4" /> Send to Brand Contact
        </Button>
      </div>
    </div>
  );
};

export default BrandReportsTab;
