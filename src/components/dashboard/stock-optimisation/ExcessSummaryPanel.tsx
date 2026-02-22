import { useState } from "react";
import DataTable from "@/components/dashboard/DataTable";

interface ModelExcess {
  id: string;
  modelNo: string;
  totalSupply: number;
  optQty: number;
  excessStock: number;
}

const excessData: ModelExcess[] = [
  { id: "1", modelNo: "N130", totalSupply: 305, optQty: 121, excessStock: 184 },
  { id: "2", modelNo: "iPhone 17-256GB", totalSupply: 188, optQty: 19, excessStock: 169 },
  { id: "3", modelNo: "Y400/8/128GB5G", totalSupply: 150, optQty: 50, excessStock: 100 },
  { id: "4", modelNo: "Galaxy S25 Ultra", totalSupply: 120, optQty: 40, excessStock: 80 },
  { id: "5", modelNo: "Oppo A3 Pro", totalSupply: 90, optQty: 30, excessStock: 60 },
  { id: "6", modelNo: "Vivo V30", totalSupply: 70, optQty: 25, excessStock: 45 },
];

interface Props {
  onSelectModel: (modelId: string) => void;
  selectedModelId: string | null;
}

const ExcessSummaryPanel = ({ onSelectModel, selectedModelId }: Props) => {
  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden flex flex-col h-full">
      <div className="p-4 border-b border-border bg-muted/20">
        <h2 className="text-lg font-semibold text-foreground">Modelwise — Excess Summary</h2>
      </div>
      <div className="flex-1 overflow-auto p-0">
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-muted/80 backdrop-blur-sm border-b border-border text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground z-10">
            <tr>
              <th className="px-4 py-3">Model No</th>
              <th className="px-4 py-3">Total Supply</th>
              <th className="px-4 py-3">Optimization Qty</th>
              <th className="px-4 py-3">Excess Stock</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {excessData.sort((a, b) => b.excessStock - a.excessStock).map((row) => {
              const isHighExcess = row.excessStock > 150;
              const isSelected = selectedModelId === row.id;
              return (
                <tr
                  key={row.id}
                  onClick={() => onSelectModel(row.id)}
                  className={`transition-colors cursor-pointer hover:bg-muted/30 ${
                    isSelected ? "bg-accent/10 border-l-2 border-l-accent" : ""
                  } ${isHighExcess && !isSelected ? "bg-danger/10" : ""}`}
                >
                  <td className="px-4 py-3 font-medium text-foreground">{row.modelNo}</td>
                  <td className="px-4 py-3">{row.totalSupply}</td>
                  <td className="px-4 py-3">{row.optQty}</td>
                  <td className={`px-4 py-3 font-bold ${isHighExcess ? "text-danger" : ""}`}>
                    {row.excessStock}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ExcessSummaryPanel;
