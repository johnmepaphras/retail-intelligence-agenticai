import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Bell, Package, Target, TrendingDown } from "lucide-react";

const alertRules = [
  {
    icon: Package,
    title: "Ageing Stock Alert",
    desc: "Notify when stock age exceeds threshold",
    enabled: true,
    threshold: "90 days",
  },
  {
    icon: Target,
    title: "Target Risk Alert",
    desc: "Notify when achievement falls below threshold with days remaining",
    enabled: true,
    threshold: "70%",
  },
  {
    icon: TrendingDown,
    title: "Sales Drop Alert",
    desc: "Notify when daily sales drop below average by threshold",
    enabled: true,
    threshold: "30%",
  },
  {
    icon: Bell,
    title: "Transfer Pending Alert",
    desc: "Remind ASMs of pending transfer approvals",
    enabled: false,
    threshold: "24 hours",
  },
];

const AlertConfigSection = () => (
  <div className="space-y-6">
    <div>
      <h2 className="text-xl font-semibold text-foreground">Alert Configuration</h2>
      <p className="text-sm text-muted-foreground">Configure alert rules and notification thresholds</p>
    </div>

    <div className="space-y-3">
      {alertRules.map((rule) => {
        const Icon = rule.icon;
        return (
          <Card key={rule.title}>
            <CardContent className="py-4 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex items-center gap-3 flex-1">
                <div className="h-9 w-9 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                  <Icon className="h-4 w-4 text-accent" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{rule.title}</p>
                  <p className="text-xs text-muted-foreground">{rule.desc}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Label className="text-xs text-muted-foreground whitespace-nowrap">Threshold</Label>
                  <Input defaultValue={rule.threshold} className="w-24 h-8 text-xs" />
                </div>
                <Switch defaultChecked={rule.enabled} />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>

    <div className="flex justify-end">
      <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Save Configuration</Button>
    </div>
  </div>
);

export default AlertConfigSection;
