import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import ChartWrapper from "@/components/dashboard/ChartWrapper";

const data = [
  { name: "Coimbatore", value: 42, color: "hsl(214, 59%, 26%)" },
  { name: "Tirupur", value: 22, color: "hsl(179, 79%, 27%)" },
  { name: "Erode", value: 15, color: "hsl(33, 100%, 44%)" },
  { name: "Salem", value: 12, color: "hsl(149, 64%, 29%)" },
  { name: "Others", value: 9, color: "hsl(214, 15%, 60%)" },
];

const CityContributionChart = () => (
  <ChartWrapper title="City-wise Sales Contribution" subtitle="MTD distribution">
    <div className="h-56 relative">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={50} outerRadius={78} paddingAngle={3} dataKey="value">
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ backgroundColor: "hsl(0, 0%, 100%)", border: "1px solid hsl(214, 20%, 88%)", borderRadius: "8px", fontSize: "12px" }}
            formatter={(v: number) => [`${v}%`, "Share"]}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-center">
          <p className="text-lg font-bold text-foreground">₹1.84Cr</p>
          <p className="text-[10px] text-muted-foreground">Cluster MTD</p>
        </div>
      </div>
    </div>
    <div className="flex flex-wrap gap-3 mt-2">
      {data.map((d) => (
        <div key={d.name} className="flex items-center gap-1.5 text-xs">
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
          <span className="text-muted-foreground">{d.name}</span>
          <span className="font-semibold text-foreground">{d.value}%</span>
        </div>
      ))}
    </div>
  </ChartWrapper>
);

export default CityContributionChart;
