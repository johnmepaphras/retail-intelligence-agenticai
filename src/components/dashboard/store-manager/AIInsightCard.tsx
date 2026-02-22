import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const AIInsightCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl p-5 perceiva-gradient text-white"
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
          <Sparkles className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <p className="text-xs font-semibold uppercase tracking-wider opacity-80 mb-1">
            Perceiva AI Insight
          </p>
          <p className="text-sm leading-relaxed opacity-95">
            Your accessories category is tracking 23% below target. Stores in your cluster with
            excess accessory stock: Tirupur (₹1.2L), Salem (₹80K). Consider a transfer request to
            boost both sales and stock optimization.
          </p>
          <div className="flex gap-2 mt-4">
            <Button
              size="sm"
              className="bg-white/20 hover:bg-white/30 text-white border-white/25 border text-xs h-8"
            >
              Request Transfer
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="text-white hover:bg-white/15 text-xs h-8"
            >
              Ask Perceiva
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AIInsightCard;
