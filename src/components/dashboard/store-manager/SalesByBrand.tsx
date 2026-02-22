import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, Tooltip } from "recharts";
import ChartWrapper from "@/components/dashboard/ChartWrapper";

const brandData = [
  { name: "Samsung", value: 5.8, pct: 31, color: "#1428A0" },
  { name: "Apple", value: 4.2, pct: 23, color: "#555555" },
  { name: "Vivo", value: 3.1, pct: 17, color: "#415FFF" },
  { name: "Oppo", value: 2.8, pct: 15, color: "#1E8449" },
  { name: "Xiaomi", value: 2.5, pct: 14, color: "#FF6700" },
];

const SalesByBrand = () => {
  return (
    <ChartWrapper title="Sales by Brand" subtitle="MTD — ₹ in Lakhs">
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={brandData} layout="vertical" margin={{ left: 10 }}>
            <XAxis type="number" tick={{ fontSize: 11 }} stroke="hsl(214, 15%, 46%)" />
            <YAxis
              dataKey="name"
              type="category"
              tick={{ fontSize: 12 }}
              stroke="hsl(214, 15%, 46%)"
              width={70}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(0, 0%, 100%)",
                border: "1px solid hsl(214, 20%, 88%)",
                borderRadius: "8px",
                fontSize: "12px",
              }}
              formatter={(v: number) => [`₹${v}L`, "Sales"]}
            />
            <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24}>
              {brandData.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      {/* Legend */}
      <div className="flex flex-wrap gap-3 mt-2">
        {brandData.map((b) => (
          <div key={b.name} className="flex items-center gap-1.5 text-xs">
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: b.color }} />
            <span className="text-muted-foreground">{b.name}</span>
            <span className="font-semibold text-foreground">{b.pct}%</span>
          </div>
        ))}
      </div>
    </ChartWrapper>
  );
};

export default SalesByBrand;
