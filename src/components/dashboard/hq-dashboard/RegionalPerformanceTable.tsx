import React, { useState } from "react";
import { ChevronDown, ChevronRight, Activity, AlertTriangle, CheckCircle2 } from "lucide-react";

interface RSMData {
  id: string;
  name: string;
  stores: number;
  mtdSales: string;
  target: string;
  achPct: number;
  vsLy: string;
  stockHealth: "critical" | "warning" | "healthy";
  asms: {
    name: string;
    stores: number;
    achPct: number;
  }[];
}

const tableData: RSMData[] = [
  {
    id: "rsm1", name: "Arul", stores: 24, mtdSales: "₹5.2 Cr", target: "₹8.5 Cr", achPct: 61, vsLy: "↓ 4%", stockHealth: "critical",
    asms: [
      { name: "Yuvaraj", stores: 8, achPct: 58 },
      { name: "Sivaraj", stores: 8, achPct: 64 },
      { name: "Rejasekar", stores: 8, achPct: 61 },
    ]
  },
  {
    id: "rsm2", name: "Karthik", stores: 32, mtdSales: "₹9.8 Cr", target: "₹10.4 Cr", achPct: 94, vsLy: "↑ 18%", stockHealth: "healthy",
    asms: [
      { name: "Priya", stores: 11, achPct: 98 },
      { name: "Amit", stores: 10, achPct: 91 },
      { name: "Deepa", stores: 11, achPct: 93 },
    ]
  },
  {
    id: "rsm3", name: "Bala", stores: 27, mtdSales: "₹7.9 Cr", target: "₹10.1 Cr", achPct: 78, vsLy: "↑ 8%", stockHealth: "warning",
    asms: [
      { name: "Ramesh", stores: 9, achPct: 82 },
      { name: "Suresh", stores: 9, achPct: 74 },
      { name: "Kumar", stores: 9, achPct: 78 },
    ]
  },
];

const HealthIcon = ({ health }: { health: string }) => {
  if (health === "critical") return <Activity className="w-4 h-4 text-danger" />;
  if (health === "warning") return <AlertTriangle className="w-4 h-4 text-warning" />;
  return <CheckCircle2 className="w-4 h-4 text-success" />;
};

const AchPill = ({ pct }: { pct: number }) => {
  let color = "bg-danger/10 text-danger border-danger/20";
  if (pct >= 90) color = "bg-success/10 text-success border-success/20";
  else if (pct >= 70) color = "bg-warning/10 text-warning border-warning/20";
  
  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${color}`}>
      {pct}%
    </span>
  );
};

const RegionalPerformanceTable = () => {
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());

  const toggleRow = (id: string) => {
    const newSet = new Set(expandedRows);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setExpandedRows(newSet);
  };

  return (
    <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden h-full">
      <div className="p-5 border-b border-border bg-muted/20">
        <h3 className="font-bold text-lg text-foreground">Regional Performance</h3>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground border-b border-border">
            <tr>
              <th className="px-4 py-3 w-8"></th>
              <th className="px-4 py-3">RSM</th>
              <th className="px-4 py-3 text-center">Stores</th>
              <th className="px-4 py-3">MTD Sales</th>
              <th className="px-4 py-3">Target</th>
              <th className="px-4 py-3 text-center">Ach %</th>
              <th className="px-4 py-3">vs LY</th>
              <th className="px-4 py-3 text-center">Health</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {tableData.map((row) => (
              <React.Fragment key={row.id}>
                {/* Main Row */}
                <tr 
                  className="hover:bg-muted/20 transition-colors cursor-pointer"
                  onClick={() => toggleRow(row.id)}
                >
                  <td className="px-4 py-3 text-muted-foreground">
                    {expandedRows.has(row.id) ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </td>
                  <td className="px-4 py-3 font-bold text-foreground">{row.name}</td>
                  <td className="px-4 py-3 text-center text-muted-foreground">{row.stores}</td>
                  <td className="px-4 py-3 font-medium">{row.mtdSales}</td>
                  <td className="px-4 py-3 text-muted-foreground">{row.target}</td>
                  <td className="px-4 py-3 text-center"><AchPill pct={row.achPct} /></td>
                  <td className={`px-4 py-3 font-medium ${row.vsLy.includes('↑') ? 'text-success' : 'text-danger'}`}>{row.vsLy}</td>
                  <td className="px-4 py-3 flex justify-center"><HealthIcon health={row.stockHealth} /></td>
                </tr>
                
                {/* Expanded ASM Rows */}
                {expandedRows.has(row.id) && (
                  <tr>
                    <td colSpan={8} className="p-0 bg-muted/5">
                      <div className="pl-12 pr-4 py-3 border-l-2 border-accent/40 m-2 rounded bg-background/50">
                        <div className="grid grid-cols-3 gap-4">
                          {row.asms.map((asm, i) => (
                            <div key={i} className="flex items-center justify-between p-2 rounded border border-border/50 bg-card">
                              <div>
                                <p className="text-xs font-semibold text-foreground">{asm.name}</p>
                                <p className="text-[10px] text-muted-foreground">{asm.stores} stores</p>
                              </div>
                              <AchPill pct={asm.achPct} />
                            </div>
                          ))}
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RegionalPerformanceTable;
