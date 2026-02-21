import { useLocation, Link } from "react-router-dom";
import { LayoutDashboard, TrendingUp, Package, Target, BrainCircuit } from "lucide-react";

const tabs = [
  { title: "Home", url: "/", icon: LayoutDashboard },
  { title: "Sales", url: "/sales", icon: TrendingUp },
  { title: "Inventory", url: "/inventory", icon: Package },
  { title: "Targets", url: "/targets", icon: Target },
  { title: "AI", url: "/ai-insights", icon: BrainCircuit },
];

const MobileTabBar = () => {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden border-t border-border bg-card">
      <ul className="flex items-center justify-around h-14">
        {tabs.map((tab) => {
          const isActive = location.pathname === tab.url;
          const Icon = tab.icon;
          return (
            <li key={tab.title}>
              <Link
                to={tab.url}
                className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-colors ${
                  isActive ? "text-accent" : "text-muted-foreground"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="text-[10px] font-medium">{tab.title}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default MobileTabBar;