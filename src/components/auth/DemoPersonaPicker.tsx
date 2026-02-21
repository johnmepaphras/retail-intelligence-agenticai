import { motion } from "framer-motion";
import { useAuth, PERSONAS, UserRole } from "@/contexts/AuthContext";
import {
  Store,
  Users,
  Map,
  LayoutGrid,
  Building2,
  ArrowLeft,
} from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Store: <Store className="h-6 w-6" />,
  Users: <Users className="h-6 w-6" />,
  Map: <Map className="h-6 w-6" />,
  LayoutGrid: <LayoutGrid className="h-6 w-6" />,
  Building2: <Building2 className="h-6 w-6" />,
};

const roleDescriptions: Record<UserRole, string> = {
  store_manager: "Daily sales vs target, stock health, ageing alerts, brand-wise performance at your store.",
  asm: "Cluster performance, cross-store comparisons, stock transfer approvals, early warnings.",
  rsm: "Regional view, ASM benchmarking, regional target allocation and monitoring.",
  category_manager: "Cross-geography brand performance, sell-through rates, stock availability by model.",
  hq: "National dashboard, all-metric overview, working capital in stock, strategic KPIs.",
};

interface DemoPersonaPickerProps {
  onBack: () => void;
}

const DemoPersonaPicker = ({ onBack }: DemoPersonaPickerProps) => {
  const { login } = useAuth();
  const roles = Object.values(PERSONAS);

  return (
    <div>
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to login
      </button>

      <h2 className="text-2xl font-bold text-foreground tracking-tight">Demo Mode</h2>
      <p className="text-sm text-muted-foreground mt-1 mb-6">
        Choose a persona to explore Perceiva from their perspective
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {roles.map((persona, i) => (
          <motion.button
            key={persona.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            onClick={() => login(persona.id)}
            className="group text-left p-4 rounded-xl border border-border bg-card hover:border-accent hover:shadow-md transition-all duration-200"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                {iconMap[persona.icon]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground">{persona.role}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{persona.name}</p>
                <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                  {roleDescriptions[persona.id]}
                </p>
                <div className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/10 text-[10px] font-semibold text-primary">
                  {persona.scopeLabel}
                </div>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default DemoPersonaPicker;