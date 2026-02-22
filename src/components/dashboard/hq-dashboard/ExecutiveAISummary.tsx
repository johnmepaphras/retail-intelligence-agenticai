import { Sparkles, Download, Share2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const ExecutiveAISummary = () => {
  return (
    <div className="relative overflow-hidden rounded-xl border border-primary/20 bg-primary shadow-lg p-6 md:p-8 mt-8 text-primary-foreground">
      {/* Background Watermark/Gradient */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-accent/20 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none">
         <Sparkles className="w-64 h-64" />
      </div>

      <div className="relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-primary-foreground/10 mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-accent/20 p-2 rounded-lg backdrop-blur-sm border border-accent/30">
              <Sparkles className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white">Executive Intelligence Brief</h2>
              <p className="text-sm text-primary-foreground/70 font-medium">February 19, 2026</p>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" className="bg-transparent border-primary-foreground/20 text-white hover:bg-primary-foreground/10 h-9 gap-2">
              <Download className="w-4 h-4" /> PDF Board Report
            </Button>
            <Button variant="outline" size="sm" className="bg-transparent border-primary-foreground/20 text-white hover:bg-primary-foreground/10 h-9 gap-2">
              <Share2 className="w-4 h-4" /> Email
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-widest text-accent flex items-center gap-2">
              Performance
            </h3>
            <p className="text-sm leading-relaxed text-white/90">
              The business is tracking at <strong className="text-white">78%</strong> of MTD target with 9 days remaining. At current pace, projected achievement is <strong className="text-white">91% (₹21.1 Cr vs ₹23.2 Cr target)</strong>. 
              <br/><br/>
              <span className="text-danger-foreground/90 font-medium bg-danger/20 px-1 py-0.5 rounded">Three RSM regions are underperforming</span>: Arul's cluster at 61%, needing immediate intervention.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-widest text-accent flex items-center gap-2">
              Stock Intelligence
            </h3>
            <p className="text-sm leading-relaxed text-white/90">
              <strong className="text-danger-foreground/90 bg-danger/20 px-1 py-0.5 rounded font-medium">₹8.4 Cr in critical ageing stock</strong> requires action. 
              <br/><br/>
              Stock Optimisation AI has identified <strong className="text-white">312 transfer opportunities</strong> that could redistribute ₹2.1 Cr of excess stock to high-demand locations.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-widest text-accent flex items-center gap-2">
              Opportunity & Risk
            </h3>
            <p className="text-sm leading-relaxed text-white/90">
              Samsung has a <strong className="text-warning text-yellow-300">national stockout risk at 14 stores</strong> — current stock of the Galaxy S25 will last 6 days at current velocity.
              <br/><br/>
              Procurement action is highly recommended before the weekend peak.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-primary-foreground/10 flex justify-end">
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
            View Full AI Analysis <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ExecutiveAISummary;
