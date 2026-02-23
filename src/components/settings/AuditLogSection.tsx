import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Download, Search } from "lucide-react";

const actionColors: Record<string, string> = {
  Login: "bg-primary/10 text-primary",
  "Target Revision": "bg-accent/10 text-accent",
  "Transfer Raised": "bg-warning/10 text-warning",
  "Alert Dismissed": "bg-muted text-muted-foreground",
  "User Invited": "bg-success/10 text-success",
  "Config Changed": "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
};

const logs = [
  { timestamp: "18 Feb 2026, 10:02 AM", user: "Suresh Menon", action: "Login", details: "Logged in from Chrome / Windows", ip: "103.42.88.14" },
  { timestamp: "18 Feb 2026, 9:45 AM", user: "Suresh Menon", action: "Target Revision", details: "Updated Feb targets for Coimbatore cluster — Mobile +5%", ip: "103.42.88.14" },
  { timestamp: "18 Feb 2026, 9:30 AM", user: "Priya Sharma", action: "Transfer Raised", details: "Samsung A14 × 5 from Tirupur → Coimbatore", ip: "223.186.22.91" },
  { timestamp: "17 Feb 2026, 6:15 PM", user: "Vikram Patel", action: "Alert Dismissed", details: "Dismissed ageing stock alert for Salem store", ip: "49.207.12.33" },
  { timestamp: "17 Feb 2026, 4:00 PM", user: "Suresh Menon", action: "User Invited", details: "Invited kavitha@store.com as Store Manager", ip: "103.42.88.14" },
  { timestamp: "17 Feb 2026, 2:30 PM", user: "Suresh Menon", action: "Config Changed", details: "Changed ERP sync frequency from Daily to Hourly", ip: "103.42.88.14" },
  { timestamp: "16 Feb 2026, 11:00 AM", user: "Priya Sharma", action: "Login", details: "Logged in from Safari / iOS", ip: "223.186.22.91" },
  { timestamp: "16 Feb 2026, 9:20 AM", user: "Rajesh Kumar", action: "Transfer Raised", details: "Requested iPhone 15 × 2 transfer to Saibaba Colony", ip: "106.51.44.17" },
];

const AuditLogSection = () => {
  const [search, setSearch] = useState("");
  const [actionFilter, setActionFilter] = useState("all");

  const filtered = logs.filter((l) => {
    const matchesSearch = l.user.toLowerCase().includes(search.toLowerCase()) || l.details.toLowerCase().includes(search.toLowerCase());
    const matchesAction = actionFilter === "all" || l.action === actionFilter;
    return matchesSearch && matchesAction;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Audit Log</h2>
          <p className="text-sm text-muted-foreground">Track all user activity and system changes</p>
        </div>
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4 mr-1.5" /> Download CSV
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search by user or details…" value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Select value={actionFilter} onValueChange={setActionFilter}>
          <SelectTrigger className="w-44"><SelectValue placeholder="Action type" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Actions</SelectItem>
            <SelectItem value="Login">Login</SelectItem>
            <SelectItem value="Target Revision">Target Revision</SelectItem>
            <SelectItem value="Transfer Raised">Transfer Raised</SelectItem>
            <SelectItem value="Alert Dismissed">Alert Dismissed</SelectItem>
            <SelectItem value="User Invited">User Invited</SelectItem>
            <SelectItem value="Config Changed">Config Changed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Action</TableHead>
                <TableHead className="hidden md:table-cell">Details</TableHead>
                <TableHead className="hidden lg:table-cell">IP Address</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((l, i) => (
                <TableRow key={i}>
                  <TableCell className="text-xs text-muted-foreground whitespace-nowrap">{l.timestamp}</TableCell>
                  <TableCell className="font-medium text-sm">{l.user}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className={actionColors[l.action] || ""}>{l.action}</Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-xs text-muted-foreground max-w-xs truncate">{l.details}</TableCell>
                  <TableCell className="hidden lg:table-cell text-xs font-mono text-muted-foreground">{l.ip}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default AuditLogSection;
