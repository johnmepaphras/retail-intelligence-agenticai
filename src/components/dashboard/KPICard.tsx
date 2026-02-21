import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";

interface KPICardProps {
  label: string;
  value: string;
  trend?: number; // percentage change
  trendLabel?: string;
  sparklineData?: number[];
  icon?: React.ReactNode;
}

const KPICard = ({ label, value, trend, trendLabel, sparklineData, icon }: KPICardProps) => {
  const trendDirection = trend === undefined ? "neutral" : trend >= 0 ? "up" : "down";
  const trendColor =
    trendDirection === "up" ? "text-success" : trendDirection === "down" ? "text-danger" : "text-muted-foreground";
  const trendBg =
    trendDirection === "up"
      ? "bg-success/10"
      : trendDirection === "down"
      ? "bg-danger/10"
      : "bg-muted";

  const chartData = sparklineData?.map((v, i) => ({ v, i })) || [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl border border-border bg-card p-5 flex flex-col justify-between gap-3 hover:shadow-md transition-shadow"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="metric-label">{label}</p>
          <p className="metric-value mt-1 text-foreground">{value}</p>
        </div>
        {icon && (
          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
            {icon}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        {trend !== undefined && (
          <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${trendColor} ${trendBg}`}>
            {trendDirection === "up" ? (
              <TrendingUp className="h-3 w-3" />
            ) : trendDirection === "down" ? (
              <TrendingDown className="h-3 w-3" />
            ) : (
              <Minus className="h-3 w-3" />
            )}
            <span>{Math.abs(trend)}%</span>
            {trendLabel && <span className="text-muted-foreground ml-1">{trendLabel}</span>}
          </div>
        )}

        {chartData.length > 0 && (
          <div className="w-20 h-8">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id={`sparkGrad-${label}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(179, 79%, 27%)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="hsl(179, 79%, 27%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone"
                  dataKey="v"
                  stroke="hsl(179, 79%, 27%)"
                  strokeWidth={1.5}
                  fill={`url(#sparkGrad-${label})`}
                  dot={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default KPICard;