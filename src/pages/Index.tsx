import { useAuth } from "@/contexts/AuthContext";
import StoreManagerDashboard from "./StoreManagerDashboard";
import ASMDashboard from "./ASMDashboard";
import RSMDashboard from "./RSMDashboard";

const Index = () => {
  const { currentPersona } = useAuth();
  const role = currentPersona?.id;

  if (role === "asm") return <ASMDashboard />;
  if (role === "rsm") return <RSMDashboard />;

  // Default: Store Manager (also used for category_manager & hq for now)
  return <StoreManagerDashboard />;
};

export default Index;
