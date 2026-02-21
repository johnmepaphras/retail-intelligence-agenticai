import { Download } from "lucide-react";

interface ChartWrapperProps {
  title: string;
  subtitle?: string;
  onDownload?: () => void;
  children: React.ReactNode;
}

const ChartWrapper = ({ title, subtitle, onDownload, children }: ChartWrapperProps) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-foreground">{title}</h3>
          {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
        </div>
        {onDownload && (
          <button
            onClick={onDownload}
            className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
          >
            <Download className="h-4 w-4" />
          </button>
        )}
      </div>
      {children}
    </div>
  );
};

export default ChartWrapper;