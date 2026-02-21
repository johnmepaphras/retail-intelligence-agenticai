import { AlertTriangle, CheckCircle, AlertCircle, Info } from "lucide-react";

type AlertLevel = "success" | "warning" | "danger" | "info";

interface AlertBadgeProps {
  level: AlertLevel;
  label: string;
}

const config: Record<AlertLevel, { icon: typeof Info; bg: string; text: string }> = {
  success: { icon: CheckCircle, bg: "bg-success/10", text: "text-success" },
  warning: { icon: AlertTriangle, bg: "bg-warning/10", text: "text-warning" },
  danger: { icon: AlertCircle, bg: "bg-danger/10", text: "text-danger" },
  info: { icon: Info, bg: "bg-accent/10", text: "text-accent" },
};

const AlertBadge = ({ level, label }: AlertBadgeProps) => {
  const { icon: Icon, bg, text } = config[level];

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${bg} ${text}`}>
      <Icon className="h-3.5 w-3.5" />
      {label}
    </span>
  );
};

export default AlertBadge;