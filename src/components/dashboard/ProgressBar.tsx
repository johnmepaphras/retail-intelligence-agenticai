import { motion } from "framer-motion";

interface ProgressBarProps {
  value: number; // 0–100
  label?: string;
  showLabel?: boolean;
  size?: "sm" | "md" | "lg";
}

const ProgressBar = ({ value, label, showLabel = true, size = "md" }: ProgressBarProps) => {
  const clampedValue = Math.min(100, Math.max(0, value));

  // Threshold-based coloring
  const getColor = (v: number) => {
    if (v >= 90) return { bar: "bg-success", text: "text-success" };
    if (v >= 70) return { bar: "bg-warning", text: "text-warning" };
    return { bar: "bg-danger", text: "text-danger" };
  };

  const colors = getColor(clampedValue);
  const heights = { sm: "h-1.5", md: "h-2.5", lg: "h-4" };

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex items-center justify-between mb-1.5">
          {label && <span className="text-xs font-medium text-muted-foreground">{label}</span>}
          <span className={`text-xs font-bold ${colors.text}`}>{clampedValue}%</span>
        </div>
      )}
      <div className={`w-full rounded-full bg-muted overflow-hidden ${heights[size]}`}>
        <motion.div
          className={`h-full rounded-full ${colors.bar}`}
          initial={{ width: 0 }}
          animate={{ width: `${clampedValue}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;