import { X, Sparkles, AlertCircle, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export type AlertType = "critical" | "warning" | "success" | "info";

interface AlertCardProps {
  type: AlertType;
  category: string;
  timeAgo: string;
  title: string;
  details?: string;
  impact?: string;
  buttons: { label: string; primary?: boolean; onClick?: () => void }[];
}

const AlertCard = ({ type, category, timeAgo, title, details, impact, buttons }: AlertCardProps) => {
  let borderColor = "border-l-border";
  let badgeColor = "bg-muted text-muted-foreground";
  let Icon = AlertCircle;
  let bgClass = "bg-card";

  if (type === "critical") {
    borderColor = "border-l-danger border-danger/20";
    badgeColor = "bg-danger text-danger-foreground";
    Icon = AlertCircle;
    bgClass = "bg-danger/5";
  } else if (type === "warning") {
    borderColor = "border-l-warning border-warning/20";
    badgeColor = "bg-warning text-warning-foreground";
    Icon = AlertTriangle;
    bgClass = "bg-warning/5";
  } else if (type === "success") {
    borderColor = "border-l-success border-success/20";
    badgeColor = "bg-success/20 text-success";
    Icon = CheckCircle2;
  } else if (type === "info") {
    borderColor = "border-l-accent border-accent/20";
    badgeColor = "bg-accent/20 text-accent";
    Icon = Sparkles;
  }

  return (
    <div className={`relative rounded-xl border-y border-r border-l-4 ${borderColor} ${bgClass} p-5 shadow-sm transition-all hover:shadow-md group`}>
      {/* Dismiss Button */}
      <button className="absolute top-4 right-4 p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded-full transition-colors opacity-0 group-hover:opacity-100">
        <X className="w-4 h-4" />
      </button>

      {/* Header */}
      <div className="flex items-center gap-2 mb-3 pr-8">
        <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${badgeColor}`}>
          <Icon className="w-3 h-3" />
          {type === "info" ? "AI INSIGHT" : type}
        </div>
        <span className="text-muted-foreground text-xs font-medium px-1">·</span>
        <span className="text-muted-foreground text-xs font-semibold uppercase tracking-wider">{category}</span>
        <span className="text-muted-foreground text-xs font-medium px-1">·</span>
        <span className="text-muted-foreground text-xs">{timeAgo}</span>
      </div>

      {/* Content */}
      <h4 className="text-base font-medium text-foreground mb-2 leading-snug">{title}</h4>
      
      {details && (
        <p className="text-sm text-foreground/80 mb-3 leading-relaxed">
          {details}
        </p>
      )}

      {/* Impact (if critical) */}
      {impact && (
        <div className="text-sm font-medium text-danger bg-danger/10 px-3 py-2 rounded-lg border border-danger/20 mb-4 inline-block">
          Impact: {impact}
        </div>
      )}

      {/* Actions */}
      {buttons.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 mt-4">
          {buttons.map((btn, i) => (
            <Button 
              key={i} 
              variant={btn.primary ? "default" : "outline"} 
              size="sm" 
              className={`h-8 text-xs ${btn.primary ? (type === "critical" ? "bg-danger text-danger-foreground hover:bg-danger/90" : type === "warning" ? "bg-warning text-warning-foreground hover:bg-warning/90" : type === "info" ? "bg-accent text-accent-foreground hover:bg-accent/90" : "") : ""}`}
              onClick={btn.onClick}
            >
              {btn.label}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
};

export default AlertCard;
