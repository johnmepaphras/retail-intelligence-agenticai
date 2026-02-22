import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Copy } from "lucide-react";

const WhatsAppConfiguration = () => {
  const [dailyBriefing, setDailyBriefing] = useState(true);
  const [allowAi, setAllowAi] = useState(true);

  const [alerts, setAlerts] = useState([
    { id: "critical", label: "Critical stock alerts (>90 days ageing)", active: true, desc: "WhatsApp ON" },
    { id: "target", label: "Target risk warnings", active: true, desc: "WhatsApp ON" },
    { id: "daily", label: "Daily achievement updates", active: false, desc: "WhatsApp OFF" },
    { id: "ai", label: "AI Insight packs", active: true, desc: "WhatsApp ON" },
    { id: "weekly", label: "Weekly narrative brief", active: true, desc: "WhatsApp ON (Mondays 8 AM)" },
  ]);

  const toggleAlert = (id: string) => {
    setAlerts(alerts.map(a => {
      if (a.id === id) {
        const newActive = !a.active;
        return {
          ...a,
          active: newActive,
          desc: newActive ? (a.id === "weekly" ? "WhatsApp ON (Mondays 8 AM)" : "WhatsApp ON") : "WhatsApp OFF"
        };
      }
      return a;
    }));
  };

  return (
    <div className="space-y-6">
      {/* Daily Briefing Settings */}
      <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-base text-foreground">Daily Briefing Settings</h3>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-muted-foreground">{dailyBriefing ? "ON" : "OFF"}</span>
            <Switch checked={dailyBriefing} onCheckedChange={setDailyBriefing} />
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5 block">Delivery Time</label>
              <select className="h-9 text-sm rounded-md border border-input bg-background px-3 w-full sm:w-48 text-foreground outline-none focus:ring-1 focus:ring-accent transition-shadow">
                <option>7:00 AM</option>
                <option selected>7:30 AM</option>
                <option>8:00 AM</option>
                <option>8:30 AM</option>
              </select>
            </div>
            <div className="flex-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5 block">Linked Phone</label>
              <div className="flex items-center gap-2 h-9 px-3 rounded-md bg-muted/30 border border-border/50 text-sm font-medium">
                <CheckCircle2 className="w-4 h-4 text-success" />
                +91 98765 43210
              </div>
            </div>
          </div>
          <div>
            <button className="text-sm font-medium text-accent hover:underline flex items-center gap-1">
              See Sample →
            </button>
          </div>
        </div>
      </div>

      {/* Alert Settings */}
      <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
        <h3 className="font-bold text-base text-foreground mb-4">Alert Settings</h3>
        <div className="space-y-3">
          {alerts.map((alert) => (
            <div key={alert.id} className="flex items-center justify-between p-3 rounded-lg border border-border/50 bg-muted/10 hover:bg-muted/20 transition-colors">
              <div className="flex items-start gap-3">
                <CheckCircle2 className={`w-5 h-5 shrink-0 ${alert.active ? "text-success" : "text-muted-foreground/30"}`} />
                <div>
                  <p className="text-sm font-medium text-foreground">{alert.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{alert.desc}</p>
                </div>
              </div>
              <Switch checked={alert.active} onCheckedChange={() => toggleAlert(alert.id)} />
            </div>
          ))}
        </div>
      </div>

      {/* AI Query via WhatsApp */}
      <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-base text-foreground">AI Query via WhatsApp</h3>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-muted-foreground">{allowAi ? "ON" : "OFF"}</span>
            <Switch checked={allowAi} onCheckedChange={setAllowAi} />
          </div>
        </div>
        
        <p className="text-sm text-foreground/80 mb-4">
          "Send any question to +91-XXXX-XXXX and get an instant AI response"
        </p>
        
        <Button variant="outline" className="gap-2 w-full sm:w-auto">
          <Copy className="w-4 h-4" />
          Copy WhatsApp Number
        </Button>
      </div>
    </div>
  );
};

export default WhatsAppConfiguration;
