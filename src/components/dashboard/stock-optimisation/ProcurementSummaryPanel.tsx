import { useState } from "react";

interface ModelProcurement {
  id: string;
  modelNo: string;
  totalDemand: number;
  optQty: number;
  yetToProcure: number;
}

const procurementData: ModelProcurement[] = [
  { id: "1", modelNo: "N130", totalDemand: 450, optQty: 121, yetToProcure: 329 },
  { id: "2", modelNo: "iPhone 17-256GB", totalDemand: 300, optQty: 19, yetToProcure: 281 },
  { id: "3", modelNo: "Y400/8/128GB5G", totalDemand: 250, optQty: 50, yetToProcure: 200 },
  { id: "4", modelNo: "Galaxy S25 Ultra", totalDemand: 180, optQty: 40, yetToProcure: 140 },
  { id: "5", modelNo: "Oppo A3 Pro", totalDemand: 120, optQty: 30, yetToProcure: 90 },
  { id: "6", modelNo: "Vivo V30", totalDemand: 100, optQty: 25, yetToProcure: 75 },
];

interface Props {
  selectedModelId: string | null;
}

const ProcurementSummaryPanel = ({ selectedModelId }: Props) => {
  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden flex flex-col h-full">
      <div className="p-4 border-b border-border bg-muted/20">
        <h2 className="text-lg font-semibold text-foreground">Modelwise — Procurement Summary</h2>
      </div>
      <div className="flex-1 overflow-auto p-0">
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-muted/80 backdrop-blur-sm border-b border-border text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground z-10">
            <tr>
              <th className="px-4 py-3">Model No</th>
              <th className="px-4 py-3">Total Demand</th>
              <th className="px-4 py-3">Optimization Qty</th>
              <th className="px-4 py-3">Yet to Procure</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {procurementData.sort((a, b) => b.totalDemand - a.totalDemand).map((row) => {
              const isSelected = selectedModelId === row.id;
              return (
                <tr
                  key={row.id}
                  className={`transition-colors hover:bg-muted/30 ${
                    isSelected ? "bg-accent/10 border-l-2 border-l-accent" : ""
                  }`}
                >
                  <td className="px-4 py-3 font-medium text-foreground">{row.modelNo}</td>
                  <td className="px-4 py-3">{row.totalDemand}</td>
                  <td className="px-4 py-3">{row.optQty}</td>
                  <td className="px-4 py-3 font-bold">{row.yetToProcure}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProcurementSummaryPanel;
