import { motion } from "framer-motion";
import { useAuth, PERSONAS, UserRole } from "@/contexts/AuthContext";
import { Store, Users, Map, LayoutGrid, Building2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const iconMap: Record<string, React.ReactNode> = {
  Store: <Store className="h-5 w-5" />,
  Users: <Users className="h-5 w-5" />,
  Map: <Map className="h-5 w-5" />,
  LayoutGrid: <LayoutGrid className="h-5 w-5" />,
  Building2: <Building2 className="h-5 w-5" />,
};

const roleDescriptions: Record<UserRole, string> = {
  store_manager: "Daily sales vs target, stock health, ageing alerts, brand-wise performance at your store.",
  asm: "Cluster performance, cross-store comparisons, stock transfer approvals, early warnings.",
  rsm: "Regional view, ASM benchmarking, regional target allocation and monitoring.",
  category_manager: "Cross-geography brand performance, sell-through rates, stock availability by model.",
  hq: "National dashboard, all-metric overview, working capital in stock, strategic KPIs.",
};

const DemoSwitchSection = () => {
  const { login, currentPersona } = useAuth();
  const roles = Object.values(PERSONAS);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-foreground">Switch Demo Persona</h2>
        <p className="text-sm text-muted-foreground">
          Switch between roles to explore Perceiva from different perspectives
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Available Personas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {roles.map((persona, i) => {
              const isActive = currentPersona?.id === persona.id;
              return (
                <motion.button
                  key={persona.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  onClick={() => login(persona.id)}
                  disabled={isActive}
                  className={`group text-left p-4 rounded-xl border transition-all duration-200 ${
                    isActive
                      ? "border-accent bg-accent/10 ring-1 ring-accent"
                      : "border-border bg-card hover:border-accent hover:shadow-md"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      isActive
                        ? "bg-accent text-accent-foreground"
                        : "bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground"
                    }`}>
                      {iconMap[persona.icon]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-foreground">{persona.role}</p>
                        {isActive && (
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-accent text-accent-foreground">
                            ACTIVE
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">{persona.name}</p>
                      <p className="text-xs text-muted-foreground mt-1.5 line-clamp-2">
                        {roleDescriptions[persona.id]}
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DemoSwitchSection;
