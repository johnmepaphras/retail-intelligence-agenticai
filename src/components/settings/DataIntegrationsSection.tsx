import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Database, RefreshCw, TestTube, ScrollText, CheckCircle2 } from "lucide-react";

const DataIntegrationsSection = () => (
  <div className="space-y-6">
    <div>
      <h2 className="text-xl font-semibold text-foreground">Data & Integrations</h2>
      <p className="text-sm text-muted-foreground">Manage ERP connections and data warehouse sync</p>
    </div>

    {/* ERP Connection */}
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base flex items-center gap-2">
            <Database className="h-4 w-4 text-accent" />
            ERP Connection
          </CardTitle>
          <Badge className="bg-success/10 text-success border-success/20" variant="outline">
            <CheckCircle2 className="h-3 w-3 mr-1" /> Connected
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">ERP Type</span>
            <p className="font-medium text-foreground">SAP Business One</p>
          </div>
          <div>
            <span className="text-muted-foreground">Last Sync</span>
            <p className="font-medium text-foreground">18 Feb 2026, 8:30 AM</p>
          </div>
          <div className="space-y-1.5">
            <Label className="text-muted-foreground">Sync Frequency</Label>
            <Select defaultValue="hourly">
              <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="15min">Every 15 min</SelectItem>
                <SelectItem value="hourly">Hourly</SelectItem>
                <SelectItem value="daily">Daily</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><TestTube className="h-3.5 w-3.5 mr-1.5" /> Test Connection</Button>
          <Button variant="outline" size="sm"><ScrollText className="h-3.5 w-3.5 mr-1.5" /> View Sync Log</Button>
        </div>
      </CardContent>
    </Card>

    {/* Data Warehouse */}
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base flex items-center gap-2">
            <Database className="h-4 w-4 text-primary" />
            Data Warehouse
          </CardTitle>
          <Badge className="bg-success/10 text-success border-success/20" variant="outline">
            <CheckCircle2 className="h-3 w-3 mr-1" /> Connected
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Last Refresh</span>
            <p className="font-medium text-foreground">18 Feb 2026, 8:45 AM</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { table: "Sales", rows: "12.4M rows" },
            { table: "Stock", rows: "890K rows" },
            { table: "Targets", rows: "24K rows" },
          ].map((t) => (
            <div key={t.table} className="bg-muted/50 rounded-lg p-3 text-center">
              <p className="text-xs text-muted-foreground">{t.table}</p>
              <p className="text-sm font-semibold text-foreground">{t.rows}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><RefreshCw className="h-3.5 w-3.5 mr-1.5" /> Force Refresh</Button>
          <Button variant="outline" size="sm"><ScrollText className="h-3.5 w-3.5 mr-1.5" /> View Schema</Button>
        </div>
      </CardContent>
    </Card>
  </div>
);

export default DataIntegrationsSection;
