import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, MapPin, Users, ChevronRight } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface TreeNode {
  code: string;
  name: string;
  city?: string;
  status: "active" | "inactive";
  children?: TreeNode[];
}

const hierarchy: TreeNode = {
  code: "NAT",
  name: "National Operations",
  status: "active",
  children: [
    {
      code: "TN",
      name: "Tamil Nadu Region",
      city: "RSM: Vikram Patel",
      status: "active",
      children: [
        {
          code: "CBE",
          name: "Coimbatore Cluster",
          city: "ASM: Priya Sharma",
          status: "active",
          children: [
            { code: "CBE-01", name: "Saibaba Colony", city: "Coimbatore", status: "active" },
            { code: "CBE-02", name: "RS Puram", city: "Coimbatore", status: "active" },
            { code: "CBE-03", name: "Gandhipuram", city: "Coimbatore", status: "active" },
            { code: "TPR-01", name: "Main Road", city: "Tirupur", status: "active" },
            { code: "TPR-02", name: "Palladam Road", city: "Tirupur", status: "inactive" },
            { code: "ERD-01", name: "Brough Road", city: "Erode", status: "active" },
            { code: "SLM-01", name: "RS Puram", city: "Salem", status: "active" },
            { code: "SLM-02", name: "Fairlands", city: "Salem", status: "active" },
          ],
        },
        {
          code: "MDU",
          name: "Madurai Cluster",
          city: "ASM: Deepak N.",
          status: "active",
          children: [
            { code: "MDU-01", name: "Anna Nagar", city: "Madurai", status: "active" },
            { code: "MDU-02", name: "KK Nagar", city: "Madurai", status: "active" },
            { code: "DGL-01", name: "Gandhi Road", city: "Dindigul", status: "active" },
          ],
        },
      ],
    },
    {
      code: "KA",
      name: "Karnataka Region",
      city: "RSM: Ramesh B.",
      status: "active",
      children: [
        {
          code: "BLR",
          name: "Bangalore Cluster",
          city: "ASM: Meena K.",
          status: "active",
          children: [
            { code: "BLR-01", name: "Koramangala", city: "Bangalore", status: "active" },
            { code: "BLR-02", name: "Indiranagar", city: "Bangalore", status: "active" },
          ],
        },
      ],
    },
  ],
};

const TreeNodeItem = ({ node, level = 0 }: { node: TreeNode; level?: number }) => {
  const [expanded, setExpanded] = useState(level < 2);
  const hasChildren = node.children && node.children.length > 0;
  const isStore = !hasChildren;
  const icons = [Building2, MapPin, Users, MapPin];
  const Icon = icons[Math.min(level, icons.length - 1)];

  return (
    <div>
      <button
        onClick={() => hasChildren && setExpanded(!expanded)}
        className={cn(
          "w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors hover:bg-muted/50 text-left",
          hasChildren && "cursor-pointer",
          !hasChildren && "cursor-default"
        )}
        style={{ paddingLeft: `${level * 20 + 12}px` }}
      >
        {hasChildren && (
          <ChevronRight className={cn("h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform", expanded && "rotate-90")} />
        )}
        {!hasChildren && <span className="w-3.5" />}
        <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
        <span className="font-medium text-foreground">{node.code}</span>
        <span className="text-muted-foreground">— {node.name}</span>
        {node.city && <span className="text-xs text-muted-foreground ml-1">({node.city})</span>}
        <Badge
          variant="outline"
          className={cn(
            "ml-auto text-[10px] px-1.5",
            node.status === "active" ? "border-success/30 text-success" : "border-muted-foreground/30 text-muted-foreground"
          )}
        >
          {node.status}
        </Badge>
      </button>
      {hasChildren && expanded && (
        <div>
          {node.children!.map((child) => (
            <TreeNodeItem key={child.code} node={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

const StoreHierarchySection = () => (
  <div className="space-y-6">
    <div>
      <h2 className="text-xl font-semibold text-foreground">Store Hierarchy</h2>
      <p className="text-sm text-muted-foreground">National → Regions → Clusters → Stores</p>
    </div>
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm text-muted-foreground">Organization Tree</CardTitle>
      </CardHeader>
      <CardContent>
        <TreeNodeItem node={hierarchy} />
      </CardContent>
    </Card>
  </div>
);

export default StoreHierarchySection;
