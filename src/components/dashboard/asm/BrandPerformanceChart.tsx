import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend } from "recharts";
import ChartWrapper from "@/components/dashboard/ChartWrapper";

const data = [
  { name: "Samsung", mtd: 42, ly: 36 },
  { name: "Apple", mtd: 28, ly: 25 },
  { name: "Vivo", mtd: 22, ly: 20 },
  { name: "Oppo", mtd: 18, ly: 21 },
  { name: "Xiaomi", mtd: 15, ly: 18 },
];

const BrandPerformanceChart = () => (
  <ChartWrapper title="Brand Performance Across Cluster" subtitle="MTD vs LY — ₹ in Lakhs">
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ left: 0 }}>
          <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="hsl(214, 15%, 46%)" />
          <YAxis tick={{ fontSize: 11 }} stroke="hsl(214, 15%, 46%)" />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(0, 0%, 100%)",
              border: "1px solid hsl(214, 20%, 88%)",
              borderRadius: "8px",
              fontSize: "12px",
            }}
            formatter={(v: number, name: string) => [`₹${v}L`, name === "mtd" ? "MTD" : "Last Year"]}
          />
          <Legend formatter={(v) => (v === "mtd" ? "MTD" : "Last Year")} wrapperStyle={{ fontSize: "12px" }} />
          <Bar dataKey="mtd" fill="hsl(214, 59%, 26%)" radius={[4, 4, 0, 0]} barSize={20} />
          <Bar dataKey="ly" fill="hsl(214, 59%, 26%, 0.35)" radius={[4, 4, 0, 0]} barSize={20} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </ChartWrapper>
);

export default BrandPerformanceChart;
