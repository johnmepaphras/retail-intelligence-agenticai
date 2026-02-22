import { motion } from "framer-motion";
import ProgressBar from "@/components/dashboard/ProgressBar";

const categoryTargets = [
  { name: "Mobile", value: 68 },
  { name: "Accessories", value: 45 },
  { name: "Finance Attachment", value: 72 },
  { name: "Insurance", value: 91 },
];

const TargetAchievement = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl border border-border bg-card p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-foreground">Overall Target Achievement</h3>
          <p className="text-xs text-muted-foreground mt-0.5">₹11.2L achieved of ₹18.4L target</p>
        </div>
        <span className="text-2xl font-bold text-warning">61%</span>
      </div>

      {/* Main progress bar */}
      <div className="mb-6">
        <div className="w-full rounded-full bg-muted overflow-hidden h-4">
          <motion.div
            className="h-full rounded-full bg-warning"
            initial={{ width: 0 }}
            animate={{ width: "61%" }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
        <div className="flex justify-between mt-1.5 text-xs text-muted-foreground">
          <span>₹0</span>
          <span>₹18.4L</span>
        </div>
      </div>

      {/* Category mini-cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {categoryTargets.map((cat) => (
          <div key={cat.name} className="rounded-lg border border-border bg-background p-3">
            <p className="text-xs font-medium text-muted-foreground mb-2">{cat.name}</p>
            <ProgressBar value={cat.value} size="sm" />
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default TargetAchievement;
