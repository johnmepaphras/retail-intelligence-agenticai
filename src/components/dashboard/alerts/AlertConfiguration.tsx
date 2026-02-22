import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

const configData = [
  { id: 1, type: "Stock Ageing Alert", condition: "Age >", threshold: "60", suffix: "days", delivery: "Web + WhatsApp", active: true },
  { id: 2, type: "Target Risk Alert", condition: "Achievement <", threshold: "70", suffix: "% by day 15", delivery: "WhatsApp only", active: true },
  { id: 3, type: "Finance Attachment", condition: "Rate <", threshold: "65", suffix: "%", delivery: "Web only", active: true },
  { id: 4, type: "Daily Sales Drop", condition: "Drop >", threshold: "20", suffix: "% vs yesterday", delivery: "Web + WhatsApp", active: false },
  { id: 5, type: "Anomaly Detection", condition: "AI-detected", threshold: "—", suffix: "", delivery: "Web + WhatsApp", active: true },
];

const AlertConfiguration = () => {
  const [configs, setConfigs] = useState(configData);

  const toggleConfig = (id: number) => {
    setConfigs(configs.map(c => c.id === id ? { ...c, active: !c.active } : c));
  };

  return (
    <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden animate-fade-in-up">
      <div className="p-5 border-b border-border bg-muted/20">
        <h3 className="font-bold text-lg text-foreground">Alert Rules Configuration</h3>
        <p className="text-sm text-muted-foreground mt-1">Configure thresholds and delivery methods for proactive alerts.</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 border-b border-border text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-5 py-3">Alert Type</th>
              <th className="px-5 py-3">Condition</th>
              <th className="px-5 py-3">Threshold</th>
              <th className="px-5 py-3">Delivery</th>
              <th className="px-5 py-3 text-right">Active</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {configs.map((row) => (
              <tr key={row.id} className="hover:bg-muted/30 transition-colors">
                <td className="px-5 py-3 font-medium text-foreground">{row.type}</td>
                <td className="px-5 py-3 text-muted-foreground">{row.condition}</td>
                <td className="px-5 py-3">
                  {row.threshold !== "—" ? (
                    <div className="flex items-center gap-2">
                      <input 
                        type="text" 
                        defaultValue={row.threshold} 
                        className="w-14 h-8 px-2 text-center text-sm border border-input rounded bg-background focus:ring-1 focus:ring-accent transition-shadow" 
                      />
                      <span className="text-muted-foreground text-xs">{row.suffix}</span>
                    </div>
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </td>
                <td className="px-5 py-3 text-muted-foreground text-xs">{row.delivery}</td>
                <td className="px-5 py-3 text-right">
                  <Switch 
                    checked={row.active} 
                    onCheckedChange={() => toggleConfig(row.id)} 
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-5 border-t border-border flex justify-end">
        <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
          Save Configuration
        </Button>
      </div>
    </div>
  );
};

export default AlertConfiguration;
