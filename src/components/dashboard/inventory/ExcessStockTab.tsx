import KPICard from "@/components/dashboard/KPICard";
import { Button } from "@/components/ui/button";
import { ArrowRightLeft } from "lucide-react";

const matrixData = [
  { row: "Total Stock", neverSold: "420", notSold1M: "850", sold1M: "1,200", total: "2,470" },
  { row: "Optimized Stock", neverSold: "150", notSold1M: "300", sold1M: "800", total: "1,250" },
  { row: "Revised Stock", neverSold: "270", notSold1M: "550", sold1M: "400", total: "1,220" },
];

const newVsOldData = [
  { row: "New Stock (<30 Days)", neverSold: "300", notSold1M: "—", sold1M: "800", total: "1,100" },
  { row: "Old Stock (>30 Days)", neverSold: "120", notSold1M: "850", sold1M: "400", total: "1,370" },
];

const ExcessStockTab = () => {
  return (
    <div className="space-y-6">
      {/* Header KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <KPICard label="Total Stores" value="77" />
        <KPICard label="Total Items" value="889" />
        <KPICard label="Total Sales Qty" value="12,450" />
        <KPICard label="Total Sales" value="₹18.2 Cr" />
        <KPICard label="Total Stock Value" value="₹46.14 Cr" />
      </div>

      <div className="flex items-center justify-between">
        <div className="flex gap-4">
          <div>
            <label className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-1 block">DSI Bucket</label>
            <select className="h-8 text-xs rounded-md border border-input bg-background px-2 text-foreground min-w-[120px]">
              <option>All DSI</option>
              <option>&gt;90 Days</option>
              <option>60-90 Days</option>
            </select>
          </div>
          <div>
            <label className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-1 block">Reach %</label>
            <select className="h-8 text-xs rounded-md border border-input bg-background px-2 text-foreground min-w-[120px]">
              <option>All Reach</option>
              <option>&lt;10%</option>
              <option>10-30%</option>
            </select>
          </div>
        </div>

        <Button className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
          <ArrowRightLeft className="h-4 w-4" />
          Request Bulk Transfer
        </Button>
      </div>

      {/* Stock Position Matrix */}
      <div className="space-y-6">
        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Stock Position Matrix</h3>
          <div className="rounded-xl border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 border-b border-border text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3">Metric</th>
                    <th className="px-4 py-3 text-danger">Never Sold</th>
                    <th className="px-4 py-3 text-warning">Not Sold &gt;1 Month</th>
                    <th className="px-4 py-3 text-success">Sold within 1 Month</th>
                    <th className="px-4 py-3 text-foreground font-bold">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {matrixData.map((row, i) => (
                    <tr key={i} className="transition-colors hover:bg-muted/30">
                      <td className="px-4 py-3 font-medium">{row.row}</td>
                      <td className="px-4 py-3 bg-danger/5 text-danger font-medium">{row.neverSold}</td>
                      <td className="px-4 py-3 bg-warning/5 text-warning-foreground font-medium">{row.notSold1M}</td>
                      <td className="px-4 py-3 bg-success/5 text-success font-medium">{row.sold1M}</td>
                      <td className="px-4 py-3 font-bold">{row.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* New Stock vs Old Stock */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">New Stock vs Old Stock Breakdown</h3>
          <div className="rounded-xl border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 border-b border-border text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3">Metric</th>
                    <th className="px-4 py-3 text-danger">Never Sold</th>
                    <th className="px-4 py-3 text-warning">Not Sold &gt;1 Month</th>
                    <th className="px-4 py-3 text-success">Sold within 1 Month</th>
                    <th className="px-4 py-3 text-foreground font-bold">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {newVsOldData.map((row, i) => (
                    <tr key={i} className="transition-colors hover:bg-muted/30">
                      <td className="px-4 py-3 font-medium">{row.row}</td>
                      <td className="px-4 py-3 bg-danger/5 text-danger font-medium">{row.neverSold}</td>
                      <td className="px-4 py-3 bg-warning/5 text-warning-foreground font-medium">{row.notSold1M}</td>
                      <td className="px-4 py-3 bg-success/5 text-success font-medium">{row.sold1M}</td>
                      <td className="px-4 py-3 font-bold">{row.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExcessStockTab;
