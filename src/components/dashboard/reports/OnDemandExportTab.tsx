import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, Loader2 } from "lucide-react";

const recentExports = [
  { file: "Sales_MTD_Feb2026.pdf", generated: "2 min ago", size: "1.2MB", status: "done" },
  { file: "Stock_Ageing_Report.xlsx", generated: "Yesterday", size: "345KB", status: "done" },
  { file: "Target_Summary_Jan.csv", generated: "3 days ago", size: "88KB", status: "pending" },
];

const OnDemandExportTab = () => {
  const [view, setView] = useState("Sales - MTD All In One (current filters applied)");

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Quick Export Section */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm space-y-4">
        <h3 className="text-lg font-bold text-foreground">Quick Export</h3>
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Selected view:</span>
            <span className="font-semibold text-accent bg-accent/10 px-2 py-1 rounded-md text-xs">{view}</span>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Format:</span>
            <Button variant="outline" size="sm" className="text-xs">PDF</Button>
            <Button variant="outline" size="sm" className="text-xs">Excel</Button>
            <Button variant="outline" size="sm" className="text-xs">CSV</Button>
          </div>
          
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-md h-9 text-sm gap-2">
            <Download className="w-4 h-4" /> Export Now
          </Button>
        </div>
      </div>

      {/* Recent Exports List */}
      <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
        <h3 className="text-lg font-bold text-foreground mb-4">Recent Exports</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground border-b border-border">
              <tr>
                <th className="px-4 py-3">File</th>
                <th className="px-4 py-3">Generated</th>
                <th className="px-4 py-3">Size</th>
                <th className="px-4 py-3 text-right">Download</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {recentExports.map((file, i) => (
                <tr key={i} className="hover:bg-muted/20 transition-colors">
                  <td className="px-4 py-3 font-medium text-foreground">{file.file}</td>
                  <td className="px-4 py-3 text-muted-foreground">{file.generated}</td>
                  <td className="px-4 py-3 text-muted-foreground">{file.size}</td>
                  <td className="px-4 py-3 text-right">
                    {file.status === "done" ? (
                        <Button variant="outline" size="sm" className="text-accent border-accent/30 text-accent hover:bg-accent/10 h-8 text-xs gap-1">
                            <Download className="w-3.5 h-3.5" /> Download
                        </Button>
                    ) : (
                        <Button variant="ghost" size="sm" className="h-8 text-xs text-muted-foreground gap-1" disabled>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" /> Generating
                        </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default OnDemandExportTab;
