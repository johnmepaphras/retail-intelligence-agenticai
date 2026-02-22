import { motion } from "framer-motion";
import { AlertTriangle, TrendingDown, CheckCircle, ArrowRight } from "lucide-react";

interface AlertItem {
  level: "danger" | "warning" | "success";
  text: string;
  action: string;
}

const alerts: AlertItem[] = [
  {
    level: "danger",
    text: "3 models ageing >90 days — ₹4.2L at risk",
    action: "View Stock",
  },
  {
    level: "warning",
    text: "Target achievement 61% — 9 days remaining",
    action: "View Targets",
  },
  {
    level: "success",
    text: "Samsung target achieved! 103%",
    action: "Great work",
  },
];

const levelConfig = {
  danger: {
    bg: "bg-danger/10",
    border: "border-danger/30",
    icon: <AlertTriangle className="h-4 w-4 text-danger shrink-0" />,
    text: "text-danger",
  },
  warning: {
    bg: "bg-warning/10",
    border: "border-warning/30",
    icon: <TrendingDown className="h-4 w-4 text-warning shrink-0" />,
    text: "text-warning",
  },
  success: {
    bg: "bg-success/10",
    border: "border-success/30",
    icon: <CheckCircle className="h-4 w-4 text-success shrink-0" />,
    text: "text-success",
  },
};

const ExceptionBanner = () => {
  if (alerts.length === 0) return null;

  return (
    <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-thin">
      {alerts.map((alert, i) => {
        const config = levelConfig[alert.level];
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl border ${config.bg} ${config.border} min-w-[280px] shrink-0 cursor-pointer hover:shadow-md transition-shadow`}
          >
            {config.icon}
            <span className="text-sm font-medium text-foreground flex-1">{alert.text}</span>
            <span className={`text-xs font-semibold ${config.text} flex items-center gap-1 shrink-0`}>
              {alert.action}
              <ArrowRight className="h-3 w-3" />
            </span>
          </motion.div>
        );
      })}
    </div>
  );
};

export default ExceptionBanner;
