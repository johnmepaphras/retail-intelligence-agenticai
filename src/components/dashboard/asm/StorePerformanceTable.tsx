import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, AlertTriangle, Package, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface StoreRow {
  name: string;
  city: string;
  mtdSales: string;
  target: string;
  achievement: number;
  vsLY: number;
  stockHealth: "good" | "warning" | "danger";
  alert?: string;
}

const storeData: StoreRow[] = [
  { name: "Saibaba Colony", city: "Coimbatore", mtdSales: "₹18.4L", target: "₹22L", achievement: 84, vsLY: 12, stockHealth: "good" },
  { name: "RS Puram", city: "Coimbatore", mtdSales: "₹24.1L", target: "₹25L", achievement: 96, vsLY: 18, stockHealth: "good" },
  { name: "Gandhipuram", city: "Coimbatore", mtdSales: "₹15.2L", target: "₹20L", achievement: 76, vsLY: -5, stockHealth: "warning", alert: "Target risk" },
  { name: "Peelamedu", city: "Coimbatore", mtdSales: "₹12.8L", target: "₹18L", achievement: 71, vsLY: 3, stockHealth: "warning" },
  { name: "Singanallur", city: "Coimbatore", mtdSales: "₹9.6L", target: "₹16L", achievement: 60, vsLY: -8, stockHealth: "danger", alert: "Ageing stock" },
  { name: "Tirupur Main", city: "Tirupur", mtdSales: "₹21.3L", target: "₹22L", achievement: 97, vsLY: 22, stockHealth: "good" },
  { name: "Tirupur South", city: "Tirupur", mtdSales: "₹11.4L", target: "₹15L", achievement: 76, vsLY: 1, stockHealth: "warning", alert: "Target risk" },
  { name: "Erode Central", city: "Erode", mtdSales: "₹16.7L", target: "₹18L", achievement: 93, vsLY: 15, stockHealth: "good" },
  { name: "Salem Town", city: "Salem", mtdSales: "₹8.9L", target: "₹14L", achievement: 64, vsLY: -12, stockHealth: "danger", alert: "Ageing stock" },
  { name: "Pollachi", city: "Pollachi", mtdSales: "₹7.2L", target: "₹12L", achievement: 60, vsLY: -3, stockHealth: "danger", alert: "Target risk" },
  { name: "Karur Hub", city: "Karur", mtdSales: "₹19.8L", target: "₹20L", achievement: 99, vsLY: 25, stockHealth: "good" },
];

const getBorderColor = (ach: number) => {
  if (ach >= 90) return "border-l-4 border-l-success";
  if (ach >= 70) return "border-l-4 border-l-warning";
  return "border-l-4 border-l-danger";
};

const getAchColor = (ach: number) => {
  if (ach >= 90) return { bg: "bg-success/10", text: "text-success", bar: "bg-success" };
  if (ach >= 70) return { bg: "bg-warning/10", text: "text-warning", bar: "bg-warning" };
  return { bg: "bg-danger/10", text: "text-danger", bar: "bg-danger" };
};

const healthDot: Record<string, string> = {
  good: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
};

interface Props {
  title?: string;
  onRowClick?: (storeName: string) => void;
}

const StorePerformanceTable = ({ title = "My Stores — MTD Performance", onRowClick }: Props) => {
  const [search, setSearch] = useState("");
  const [cityFilter, setCityFilter] = useState<string>("all");
  const [showFilters, setShowFilters] = useState(false);

  const cities = [...new Set(storeData.map((s) => s.city))];

  const filtered = storeData.filter((s) => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.city.toLowerCase().includes(search.toLowerCase());
    const matchCity = cityFilter === "all" || s.city === cityFilter;
    return matchSearch && matchCity;
  });

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl border border-border bg-card overflow-hidden">
      <div className="px-5 py-4 border-b border-border">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="text-sm font-semibold text-foreground">{title}</h3>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                placeholder="Search stores..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-8 h-8 text-xs w-48"
              />
            </div>
            <Button variant="outline" size="sm" className="h-8 text-xs gap-1" onClick={() => setShowFilters(!showFilters)}>
              <Filter className="h-3.5 w-3.5" /> Filter <ChevronDown className={`h-3 w-3 transition-transform ${showFilters ? "rotate-180" : ""}`} />
            </Button>
          </div>
        </div>
        {showFilters && (
          <div className="flex gap-2 mt-3 flex-wrap">
            <select
              className="h-8 text-xs rounded-md border border-input bg-background px-3 text-foreground"
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
            >
              <option value="all">All Cities</option>
              {cities.map((c) => (<option key={c} value={c}>{c}</option>))}
            </select>
          </div>
        )}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              {["Store Name", "MTD Sales", "Target", "Achievement", "vs LY", "Stock Health", "Alert"].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map((row, i) => {
              const ach = getAchColor(row.achievement);
              return (
                <tr
                  key={i}
                  className={`transition-colors hover:bg-muted/30 cursor-pointer ${getBorderColor(row.achievement)} ${i % 2 === 1 ? "bg-muted/10" : ""}`}
                  onClick={() => onRowClick?.(row.name)}
                >
                  <td className="px-4 py-3">
                    <div className="font-medium text-foreground">{row.name}</div>
                    <div className="text-xs text-muted-foreground">{row.city}</div>
                  </td>
                  <td className="px-4 py-3 font-semibold text-foreground">{row.mtdSales}</td>
                  <td className="px-4 py-3 text-muted-foreground">{row.target}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 rounded-full bg-muted overflow-hidden">
                        <div className={`h-full rounded-full ${ach.bar}`} style={{ width: `${Math.min(row.achievement, 100)}%` }} />
                      </div>
                      <span className={`text-xs font-bold ${ach.text}`}>{row.achievement}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-semibold ${row.vsLY >= 0 ? "text-success" : "text-danger"}`}>
                      {row.vsLY >= 0 ? "↑" : "↓"} {Math.abs(row.vsLY)}%
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className={`w-3 h-3 rounded-full ${healthDot[row.stockHealth]}`} />
                  </td>
                  <td className="px-4 py-3">
                    {row.alert && (
                      <span className="inline-flex items-center gap-1 text-xs text-danger">
                        {row.alert.includes("Ageing") ? <Package className="h-3.5 w-3.5" /> : <AlertTriangle className="h-3.5 w-3.5" />}
                        {row.alert}
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="px-5 py-3 border-t border-border text-xs text-muted-foreground">
        Showing {filtered.length} of {storeData.length} stores
      </div>
    </motion.div>
  );
};

export default StorePerformanceTable;
