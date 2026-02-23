import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, UserPlus, MoreHorizontal } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const roleColors: Record<string, string> = {
  "Store Manager": "bg-primary/10 text-primary border-primary/20",
  "ASM": "bg-accent/10 text-accent border-accent/20",
  "RSM": "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
  "HQ": "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  "Admin": "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
};

const users = [
  { name: "Rajesh Kumar", email: "rajesh@store.com", role: "Store Manager", scope: "Coimbatore Saibaba Colony", status: "active", lastActive: "18 Feb 2026, 9:12 AM" },
  { name: "Priya Sharma", email: "priya@perceiva.com", role: "ASM", scope: "Coimbatore Cluster (8 stores)", status: "active", lastActive: "18 Feb 2026, 8:45 AM" },
  { name: "Vikram Patel", email: "vikram@perceiva.com", role: "RSM", scope: "Tamil Nadu (42 stores)", status: "active", lastActive: "17 Feb 2026, 6:30 PM" },
  { name: "Suresh Menon", email: "suresh@perceiva.com", role: "HQ", scope: "National (156 stores)", status: "active", lastActive: "18 Feb 2026, 10:00 AM" },
  { name: "Kavitha R.", email: "kavitha@store.com", role: "Store Manager", scope: "Salem RS Puram", status: "inactive", lastActive: "10 Jan 2026, 3:15 PM" },
  { name: "Arun D.", email: "arun@store.com", role: "Store Manager", scope: "Tirupur Main Road", status: "active", lastActive: "18 Feb 2026, 7:50 AM" },
];

const UsersRolesSection = () => {
  const [search, setSearch] = useState("");
  const [inviteOpen, setInviteOpen] = useState(false);

  const filtered = users.filter(
    (u) => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Users & Roles</h2>
          <p className="text-sm text-muted-foreground">{users.length} users across your organization</p>
        </div>
        <Button onClick={() => setInviteOpen(true)} className="bg-accent text-accent-foreground hover:bg-accent/90">
          <UserPlus className="h-4 w-4 mr-2" /> Invite User
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search by name or email…" value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead className="hidden md:table-cell">Stores / Scope</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden lg:table-cell">Last Active</TableHead>
                <TableHead className="w-10"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((u, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium">{u.name}</TableCell>
                  <TableCell className="text-muted-foreground text-xs">{u.email}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={roleColors[u.role] || ""}>{u.role}</Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-xs text-muted-foreground">{u.scope}</TableCell>
                  <TableCell>
                    <span className="flex items-center gap-1.5 text-xs">
                      <span className={`h-2 w-2 rounded-full ${u.status === "active" ? "bg-success" : "bg-muted-foreground/40"}`} />
                      {u.status === "active" ? "Active" : "Inactive"}
                    </span>
                  </TableCell>
                  <TableCell className="hidden lg:table-cell text-xs text-muted-foreground">{u.lastActive}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>Deactivate</DropdownMenuItem>
                        <DropdownMenuItem>Reset Password</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Invite Modal */}
      <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Invite User</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="space-y-1.5">
              <Label>Email</Label>
              <Input placeholder="user@company.com" type="email" />
            </div>
            <div className="space-y-1.5">
              <Label>Full Name</Label>
              <Input placeholder="Full name" />
            </div>
            <div className="space-y-1.5">
              <Label>Role</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select role" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="store_manager">Store Manager</SelectItem>
                  <SelectItem value="asm">Area Sales Manager</SelectItem>
                  <SelectItem value="rsm">Regional Sales Manager</SelectItem>
                  <SelectItem value="hq">HQ / Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Scope</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select store / cluster" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="cbe-saibaba">Coimbatore Saibaba Colony</SelectItem>
                  <SelectItem value="cbe-cluster">Coimbatore Cluster</SelectItem>
                  <SelectItem value="tn">Tamil Nadu Region</SelectItem>
                  <SelectItem value="national">National</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setInviteOpen(false)}>Cancel</Button>
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90" onClick={() => setInviteOpen(false)}>Send Invite</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default UsersRolesSection;
