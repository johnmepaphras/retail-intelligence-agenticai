import { useState } from "react";
import { motion } from "framer-motion";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

/* ── YTD Summary ── */
const ytdData = [
  { fy: "FY 2026", sales: 142.8 },
  { fy: "FY 2025", sales: 128.4 },
  { fy: "FY 2024", sales: 115.2 },
  { fy: "FY 2023", sales: 98.6 },
  { fy: "FY 2022", sales: 82.1 },
];
const maxYtd = Math.max(...ytdData.map((d) => d.sales));

/* ── Monthly heatmap ── */
const months = ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar"];
const fys = ["FY 2026", "FY 2025", "FY 2024", "FY 2023", "FY 2022"];

const monthlyData: Record<string, number[]> = {
  "FY 2026": [11.2, 12.8, 14.1, 13.5, 15.2, 14.8, 16.1, 15.4, 0, 0, 0, 0],
  "FY 2025": [9.8, 10.5, 11.2, 12.1, 13.4, 12.8, 14.2, 13.6, 12.9, 11.8, 10.4, 12.2],
  "FY 2024": [8.4, 9.2, 10.1, 10.8, 11.5, 11.2, 12.4, 11.8, 11.2, 10.6, 9.8, 11.1],
  "FY 2023": [7.2, 7.8, 8.5, 9.1, 9.8, 9.4, 10.2, 9.6, 9.1, 8.4, 7.6, 9.2],
  "FY 2022": [6.1, 6.5, 7.2, 7.6, 8.2, 7.9, 8.6, 8.1, 7.6, 7.1, 6.4, 7.8],
};

const allMonthly = Object.values(monthlyData).flat().filter(Boolean);
const minMonth = Math.min(...allMonthly);
const maxMonth = Math.max(...allMonthly);

const getHeatColor = (v: number) => {
  if (v === 0) return "bg-muted/30";
  const ratio = (v - minMonth) / (maxMonth - minMonth);
  if (ratio > 0.8) return "bg-primary text-primary-foreground";
  if (ratio > 0.6) return "bg-primary/80 text-primary-foreground";
  if (ratio > 0.4) return "bg-accent/60 text-accent-foreground";
  if (ratio > 0.2) return "bg-accent/30 text-foreground";
  return "bg-accent/10 text-foreground";
};

/* ── Weekly data ── */
const weeks = Array.from({ length: 8 }, (_, i) => `W${i + 1}`);
const weeklyData: Record<string, number[]> = {
  "2026": [4.2, 4.8, 5.1, 4.9, 5.5, 5.2, 5.8, 5.4],
  "2025": [3.8, 4.2, 4.5, 4.3, 4.9, 4.6, 5.1, 4.8],
  "2024": [3.2, 3.6, 3.9, 3.7, 4.2, 4.0, 4.4, 4.1],
  "2023": [2.8, 3.1, 3.4, 3.2, 3.6, 3.4, 3.8, 3.5],
  "2022": [2.4, 2.7, 2.9, 2.8, 3.1, 2.9, 3.3, 3.0],
};
const maxWeek = Math.max(...Object.values(weeklyData).flat());

/* ── Day of week ── */
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const dayData: Record<string, number[]> = {
  "FY 2026": [2.1, 2.3, 2.0, 2.5, 2.8, 3.2, 1.8],
  "FY 2025": [1.9, 2.1, 1.8, 2.2, 2.5, 2.9, 1.6],
  "FY 2024": [1.7, 1.8, 1.6, 2.0, 2.2, 2.6, 1.4],
  "FY 2023": [1.4, 1.5, 1.4, 1.7, 1.9, 2.2, 1.2],
  "FY 2022": [1.2, 1.3, 1.1, 1.4, 1.6, 1.9, 1.0],
};
const allDay = Object.values(dayData).flat();
const minDay = Math.min(...allDay);
const maxDay = Math.max(...allDay);

const getDayHeat = (v: number) => {
  const ratio = (v - minDay) / (maxDay - minDay);
  if (ratio > 0.8) return "bg-primary text-primary-foreground";
  if (ratio > 0.6) return "bg-primary/70 text-primary-foreground";
  if (ratio > 0.4) return "bg-accent/50 text-accent-foreground";
  if (ratio > 0.2) return "bg-accent/25 text-foreground";
  return "bg-accent/10 text-foreground";
};

const PeriodAnalysisTab = () => {
  return (
    <div className="space-y-6">
      {/* YTD Summary + Monthly Heatmap */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* YTD Summary */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">YTD Summary</h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground py-2">FY</th>
                <th className="text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground py-2">Sales (Cr)</th>
              </tr>
            </thead>
            <tbody>
              {ytdData.map((row) => (
                <tr key={row.fy} className="border-b border-border/50">
                  <td className="py-3 font-medium text-foreground">{row.fy}</td>
                  <td className="py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-24 h-3 rounded-full bg-muted overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-primary"
                          initial={{ width: 0 }}
                          animate={{ width: `${(row.sales / maxYtd) * 100}%` }}
                          transition={{ duration: 0.8 }}
                          style={{ opacity: 0.4 + (row.sales / maxYtd) * 0.6 }}
                        />
                      </div>
                      <span className="font-bold text-foreground w-14 text-right">₹{row.sales}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Monthly Calendar Heatmap */}
        <div className="lg:col-span-2 rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Monthly Sales Heatmap</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr>
                  <th className="text-left font-semibold text-muted-foreground py-2 pr-3 uppercase tracking-wider">FY</th>
                  {months.map((m) => (
                    <th key={m} className="text-center font-semibold text-muted-foreground py-2 px-1 uppercase tracking-wider">{m}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {fys.map((fy) => (
                  <tr key={fy}>
                    <td className="py-1 pr-3 font-medium text-foreground text-xs whitespace-nowrap">{fy}</td>
                    {monthlyData[fy].map((v, i) => {
                      const lyFy = fys[fys.indexOf(fy) + 1];
                      const lyVal = lyFy ? monthlyData[lyFy][i] : 0;
                      const growth = lyVal ? (((v - lyVal) / lyVal) * 100).toFixed(0) : "—";
                      return (
                        <td key={i} className="py-1 px-0.5">
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <div className={`rounded-md px-1.5 py-2 text-center font-semibold cursor-default ${getHeatColor(v)}`}>
                                {v > 0 ? v.toFixed(1) : "—"}
                              </div>
                            </TooltipTrigger>
                            <TooltipContent className="text-xs">
                              <p className="font-semibold">₹{v} Cr</p>
                              {lyVal > 0 && <p className="text-muted-foreground">vs LY: {growth}%</p>}
                            </TooltipContent>
                          </Tooltip>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Fiscal Week Analysis */}
      <div className="rounded-xl border border-border bg-card p-5">
        <h3 className="text-sm font-semibold text-foreground mb-4">Fiscal Week Analysis</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-border">
              <tr>
                <th className="text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground py-2">Week</th>
                {Object.keys(weeklyData).map((yr) => (
                  <th key={yr} className="text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground py-2 px-3">{yr}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {weeks.map((wk, wi) => (
                <tr key={wk} className={`border-b border-border/30 ${wi % 2 === 1 ? "bg-muted/10" : ""}`}>
                  <td className="py-2.5 font-medium text-foreground">{wk}</td>
                  {Object.entries(weeklyData).map(([yr, vals]) => (
                    <td key={yr} className="py-2.5 px-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 rounded-full bg-muted overflow-hidden">
                          <div
                            className="h-full rounded-full bg-accent"
                            style={{ width: `${(vals[wi] / maxWeek) * 100}%` }}
                          />
                        </div>
                        <span className="text-xs font-semibold text-foreground">{vals[wi]}</span>
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Day Analysis Matrix */}
      <div className="rounded-xl border border-border bg-card p-5">
        <h3 className="text-sm font-semibold text-foreground mb-4">Day of Week Analysis</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr>
                <th className="text-left font-semibold text-muted-foreground py-2 pr-3 uppercase tracking-wider">FY</th>
                {days.map((d) => (
                  <th key={d} className="text-center font-semibold text-muted-foreground py-2 px-2 uppercase tracking-wider">{d}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {fys.map((fy) => (
                <tr key={fy}>
                  <td className="py-1 pr-3 font-medium text-foreground whitespace-nowrap">{fy}</td>
                  {dayData[fy].map((v, i) => (
                    <td key={i} className="py-1 px-1">
                      <div className={`rounded-md px-2 py-2.5 text-center font-semibold ${getDayHeat(v)}`}>
                        {v.toFixed(1)}
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PeriodAnalysisTab;
