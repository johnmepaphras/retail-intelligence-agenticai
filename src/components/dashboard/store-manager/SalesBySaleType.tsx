import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import ChartWrapper from "@/components/dashboard/ChartWrapper";

const saleTypeData = [
  { name: "CRED", value: 38, color: "hsl(214, 59%, 26%)" },
  { name: "FINA", value: 28, color: "hsl(179, 79%, 27%)" },
  { name: "SCRE", value: 22, color: "hsl(33, 100%, 44%)" },
  { name: "CASH", value: 12, color: "hsl(149, 64%, 29%)" },
];

const SalesBySaleType = () => {
  return (
    <ChartWrapper title="Sales by Sale Type" subtitle="MTD distribution">
      <div className="h-56 relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={saleTypeData}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={80}
              paddingAngle={3}
              dataKey="value"
            >
              {saleTypeData.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(0, 0%, 100%)",
                border: "1px solid hsl(214, 20%, 88%)",
                borderRadius: "8px",
                fontSize: "12px",
              }}
              formatter={(v: number) => [`${v}%`, "Share"]}
            />
          </PieChart>
        </ResponsiveContainer>
        {/* Center label */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <p className="text-lg font-bold text-foreground">₹18.4L</p>
            <p className="text-[10px] text-muted-foreground">Total MTD</p>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-3 mt-2">
        {saleTypeData.map((s) => (
          <div key={s.name} className="flex items-center gap-1.5 text-xs">
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.color }} />
            <span className="text-muted-foreground">{s.name}</span>
            <span className="font-semibold text-foreground">{s.value}%</span>
          </div>
        ))}
      </div>
    </ChartWrapper>
  );
};

export default SalesBySaleType;
