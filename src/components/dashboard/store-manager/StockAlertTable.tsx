import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const stockData = [
  { model: "Samsung A14 (4/64)", qty: 12, value: "₹1.08L", age: 95, action: true },
  { model: "Vivo Y16 (3/32)", qty: 8, value: "₹56K", age: 102, action: true },
  { model: "Oppo A17 (4/64)", qty: 6, value: "₹48K", age: 91, action: true },
  { model: "Realme C55 (6/64)", qty: 15, value: "₹1.35L", age: 78, action: true },
  { model: "Nokia G21 (4/64)", qty: 5, value: "₹30K", age: 115, action: true },
];

const getAgeColor = (age: number) => {
  if (age > 90) return "text-danger font-bold";
  if (age > 60) return "text-warning font-semibold";
  return "text-foreground";
};

const getAgeBg = (age: number) => {
  if (age > 90) return "bg-danger/10";
  if (age > 60) return "bg-warning/10";
  return "";
};

const StockAlertTable = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl border border-border bg-card overflow-hidden"
    >
      <div className="flex items-center gap-2 px-5 py-4 border-b border-border">
        <div className="w-2 h-2 rounded-full bg-danger animate-pulse" />
        <h3 className="text-sm font-semibold text-foreground">Stock Requiring Attention</h3>
        <span className="text-xs text-muted-foreground ml-1">({stockData.length} items)</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              {["Model", "Qty", "Value", "Age (days)", "Action"].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {stockData.map((row, i) => (
              <tr key={i} className={`transition-colors hover:bg-muted/30 ${i % 2 === 1 ? "bg-muted/10" : ""}`}>
                <td className="px-4 py-3 font-medium text-foreground">{row.model}</td>
                <td className="px-4 py-3 text-foreground">{row.qty}</td>
                <td className="px-4 py-3 text-foreground">{row.value}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex px-2 py-0.5 rounded-md text-xs ${getAgeColor(row.age)} ${getAgeBg(row.age)}`}>
                    {row.age}d
                  </span>
                </td>
                <td className="px-4 py-3">
                  <Button variant="outline" size="sm" className="text-xs border-accent text-accent hover:bg-accent hover:text-accent-foreground h-7 px-3">
                    Request Transfer
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default StockAlertTable;
