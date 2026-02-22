import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const transfers = [
  { from: "Tirupur Main", to: "Singanallur", model: "Samsung A14 (4/64)", qty: 8, aiRecommended: true },
  { from: "Karur Hub", to: "Salem Town", model: "Vivo Y16 (3/32)", qty: 5, aiRecommended: true },
];

interface Props {
  title?: string;
}

const PendingActions = ({ title = "Pending Transfer Requests" }: Props) => (
  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl border border-border bg-card overflow-hidden">
    <div className="flex items-center gap-2 px-5 py-4 border-b border-border">
      <div className="w-2 h-2 rounded-full bg-warning animate-pulse" />
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      <span className="text-xs text-muted-foreground ml-1">({transfers.length} awaiting approval)</span>
    </div>
    <div className="divide-y divide-border">
      {transfers.map((t, i) => (
        <div key={i} className="px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 text-sm">
              <span className="font-medium text-foreground">{t.from}</span>
              <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="font-medium text-foreground">{t.to}</span>
            </div>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-xs text-muted-foreground">{t.model}</span>
              <span className="text-xs text-muted-foreground">Qty: {t.qty}</span>
              {t.aiRecommended && (
                <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-accent/10 text-accent font-medium">
                  <Sparkles className="h-3 w-3" /> AI Recommended
                </span>
              )}
            </div>
          </div>
          <div className="flex gap-2">
            <Button size="sm" className="h-8 text-xs gap-1 bg-success hover:bg-success/90 text-success-foreground">
              <Check className="h-3.5 w-3.5" /> Approve
            </Button>
            <Button size="sm" variant="outline" className="h-8 text-xs gap-1 border-danger text-danger hover:bg-danger/10">
              <X className="h-3.5 w-3.5" /> Reject
            </Button>
          </div>
        </div>
      ))}
    </div>
  </motion.div>
);

export default PendingActions;
