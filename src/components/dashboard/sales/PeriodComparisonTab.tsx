import { useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";
import { Button } from "@/components/ui/button";

type QuickSelect = "lymtd_mtd" | "lytd_ytd" | "custom";

const metricsData = {
  lymtd_mtd: [
    { label: "Sales", p1: "₹1.42 Cr", p2: "₹1.84 Cr", growth: 29.6, p1Label: "LYMTD", p2Label: "MTD" },
    { label: "Sales Qty", p1: "1,842", p2: "2,187", growth: 18.7, p1Label: "LYMTD", p2Label: "MTD" },
    { label: "Avg Piecewise Sales", p1: "₹7,712", p2: "₹8,414", growth: 9.1, p1Label: "LYMTD", p2Label: "MTD" },
    { label: "Disc %", p1: "4.2%", p2: "3.8%", growth: -9.5, p1Label: "LYMTD", p2Label: "MTD" },
  ],
  lytd_ytd: [
    { label: "Sales", p1: "₹128.4 Cr", p2: "₹142.8 Cr", growth: 11.2, p1Label: "LYTD", p2Label: "YTD" },
    { label: "Sales Qty", p1: "16,420", p2: "18,560", growth: 13.0, p1Label: "LYTD", p2Label: "YTD" },
    { label: "Avg Piecewise Sales", p1: "₹7,820", p2: "₹7,694", growth: -1.6, p1Label: "LYTD", p2Label: "YTD" },
    { label: "Disc %", p1: "4.5%", p2: "4.1%", growth: -8.9, p1Label: "LYTD", p2Label: "YTD" },
  ],
  custom: [
    { label: "Sales", p1: "₹1.42 Cr", p2: "₹1.84 Cr", growth: 29.6, p1Label: "Period 1", p2Label: "Period 2" },
    { label: "Sales Qty", p1: "1,842", p2: "2,187", growth: 18.7, p1Label: "Period 1", p2Label: "Period 2" },
    { label: "Avg Piecewise Sales", p1: "₹7,712", p2: "₹8,414", growth: 9.1, p1Label: "Period 1", p2Label: "Period 2" },
    { label: "Disc %", p1: "4.2%", p2: "3.8%", growth: -9.5, p1Label: "Period 1", p2Label: "Period 2" },
  ],
};

/* Comparison tables */
interface CompRow {
  name: string;
  p1: number;
  p2: number;
}

const sectionRows: CompRow[] = [
  { name: "Mobile", p1: 112.4, p2: 128.6 },
  { name: "Accessories", p1: 8.2, p2: 7.4 },
  { name: "Tablets", p1: 5.1, p2: 6.8 },
  { name: "Wearables", p1: 2.7, p2: 4.2 },
];

const brandRows: CompRow[] = [
  { name: "Samsung", p1: 42.1, p2: 48.2 },
  { name: "Apple", p1: 30.4, p2: 35.8 },
  { name: "Vivo", p1: 19.8, p2: 22.4 },
  { name: "Oppo", p1: 16.2, p2: 18.6 },
  { name: "Xiaomi", p1: 14.8, p2: 15.2 },
];

const cityRows: CompRow[] = [
  { name: "Chennai", p1: 46.2, p2: 52.8 },
  { name: "Coimbatore", p1: 34.1, p2: 38.4 },
  { name: "Madurai", p1: 25.8, p2: 28.6 },
  { name: "Tirupur", p1: 20.5, p2: 24.2 },
  { name: "Trichy", p1: 17.2, p2: 18.9 },
];

const shopRows: CompRow[] = [
  { name: "RS Puram", p1: 22.8, p2: 26.4 },
  { name: "Tirupur Main", p1: 18.2, p2: 21.3 },
  { name: "Karur Hub", p1: 17.5, p2: 19.8 },
  { name: "Saibaba Colony", p1: 16.1, p2: 18.4 },
  { name: "Erode Central", p1: 14.2, p2: 16.7 },
];

const asmRows: CompRow[] = [
  { name: "Priya Sharma", p1: 68.4, p2: 78.2 },
  { name: "Amit Verma", p1: 52.1, p2: 58.6 },
  { name: "Deepa R", p1: 45.8, p2: 48.2 },
];

const CompTable = ({ title, rows, maxVal }: { title: string; rows: CompRow[]; maxVal: number }) => (
  <div className="rounded-xl border border-border bg-card p-5">
    <h3 className="text-sm font-semibold text-foreground mb-3">{title}</h3>
    <table className="w-full text-sm">
      <thead className="border-b border-border">
        <tr>
          {["", "P1 (₹Cr)", "P2 (₹Cr)", "Growth"].map((h) => (
            <th key={h} className="text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground py-2 px-2">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => {
          const growth = (((row.p2 - row.p1) / row.p1) * 100).toFixed(1);
          const isPositive = Number(growth) >= 0;
          return (
            <tr key={row.name} className={`border-b border-border/30 ${i % 2 === 1 ? "bg-muted/10" : ""}`}>
              <td className="py-2.5 px-2 font-medium text-foreground">{row.name}</td>
              <td className="py-2.5 px-2 text-xs text-muted-foreground">{row.p1}</td>
              <td className="py-2.5 px-2">
                <div className="flex items-center gap-2">
                  <div className="w-14 h-2 rounded-full bg-muted overflow-hidden">
                    <div className="h-full rounded-full bg-accent" style={{ width: `${(row.p2 / maxVal) * 100}%` }} />
                  </div>
                  <span className="text-xs font-semibold text-foreground">{row.p2}</span>
                </div>
              </td>
              <td className="py-2.5 px-2">
                <span className={`inline-flex items-center gap-0.5 text-xs font-semibold ${isPositive ? "text-success" : "text-danger"}`}>
                  {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {isPositive ? "↑" : "↓"}{Math.abs(Number(growth))}%
                </span>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);

const PeriodComparisonTab = () => {
  const [quickSelect, setQuickSelect] = useState<QuickSelect>("lymtd_mtd");
  const metrics = metricsData[quickSelect];

  return (
    <div className="space-y-6">
      {/* Quick select */}
      <div className="flex flex-wrap gap-2">
        {([
          { id: "lymtd_mtd", label: "LYMTD vs MTD" },
          { id: "lytd_ytd", label: "LYTD vs YTD" },
          { id: "custom", label: "Custom" },
        ] as const).map((q) => (
          <Button
            key={q.id}
            variant={quickSelect === q.id ? "default" : "outline"}
            size="sm"
            className={`text-xs h-8 ${quickSelect === q.id ? "bg-accent text-accent-foreground hover:bg-accent/90" : ""}`}
            onClick={() => setQuickSelect(q.id)}
          >
            {q.label}
          </Button>
        ))}
      </div>

      {/* Metrics row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => {
          const isPositive = m.growth >= 0;
          return (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-border bg-card p-4"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">{m.label}</p>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[10px] text-muted-foreground">{m.p1Label}</p>
                  <p className="text-sm font-semibold text-muted-foreground">{m.p1}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-muted-foreground">{m.p2Label}</p>
                  <p className="text-lg font-bold text-foreground">{m.p2}</p>
                </div>
              </div>
              <div className="mt-2 pt-2 border-t border-border flex justify-end">
                <span className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full ${isPositive ? "bg-success/10 text-success" : "bg-danger/10 text-danger"}`}>
                  {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {isPositive ? "↑" : "↓"}{Math.abs(m.growth)}%
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Comparison tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <CompTable title="Section-wise Analysis" rows={sectionRows} maxVal={Math.max(...sectionRows.map((r) => r.p2))} />
        <CompTable title="Brand Analysis" rows={brandRows} maxVal={Math.max(...brandRows.map((r) => r.p2))} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <CompTable title="City-wise Analysis" rows={cityRows} maxVal={Math.max(...cityRows.map((r) => r.p2))} />
        <CompTable title="Shop-wise Analysis" rows={shopRows} maxVal={Math.max(...shopRows.map((r) => r.p2))} />
        <CompTable title="ASM Analysis" rows={asmRows} maxVal={Math.max(...asmRows.map((r) => r.p2))} />
      </div>
    </div>
  );
};

export default PeriodComparisonTab;
