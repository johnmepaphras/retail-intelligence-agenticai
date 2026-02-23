import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MessageSquare, CheckCircle2, Send } from "lucide-react";

const WhatsAppSetupSection = () => (
  <div className="space-y-6">
    <div>
      <h2 className="text-xl font-semibold text-foreground">WhatsApp Setup</h2>
      <p className="text-sm text-muted-foreground">Configure WhatsApp Business API for report delivery</p>
    </div>

    {/* Connection Status */}
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-accent" />
            WhatsApp Business API
          </CardTitle>
          <Badge className="bg-success/10 text-success border-success/20" variant="outline">
            <CheckCircle2 className="h-3 w-3 mr-1" /> Connected
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label>Business Phone Number</Label>
            <Input defaultValue="+91 98765 00000" disabled className="bg-muted" />
          </div>
          <div className="space-y-1.5">
            <Label>Provider</Label>
            <Input defaultValue="Meta Cloud API" disabled className="bg-muted" />
          </div>
        </div>
        <Button variant="outline" size="sm">
          <Send className="h-3.5 w-3.5 mr-1.5" /> Send Test Message
        </Button>
      </CardContent>
    </Card>

    {/* Delivery Schedule */}
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Automated Report Delivery</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {[
          { report: "Daily Sales Summary", time: "9:00 AM", recipients: "All Store Managers", enabled: true },
          { report: "Weekly Performance Digest", time: "Monday 8:00 AM", recipients: "ASMs, RSMs", enabled: true },
          { report: "Stock Alert Notifications", time: "Real-time", recipients: "Relevant Managers", enabled: true },
          { report: "Monthly Target Report", time: "1st of month", recipients: "All Users", enabled: false },
        ].map((item) => (
          <div key={item.report} className="flex flex-col sm:flex-row sm:items-center gap-3 py-2 border-b border-border last:border-0">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">{item.report}</p>
              <p className="text-xs text-muted-foreground">{item.time} → {item.recipients}</p>
            </div>
            <Switch defaultChecked={item.enabled} />
          </div>
        ))}
      </CardContent>
    </Card>
  </div>
);

export default WhatsAppSetupSection;
