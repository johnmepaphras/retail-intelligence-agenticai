import { useAuth } from "@/contexts/AuthContext";
import StoreManagerDashboard from "./StoreManagerDashboard";
import ASMDashboard from "./ASMDashboard";
import RSMDashboard from "./RSMDashboard";
import HQDashboard from "./HQDashboard";

const Index = () => {
  const { currentPersona } = useAuth();
  const role = currentPersona?.id;

  if (role === "hq") return <HQDashboard />;
  if (role === "asm") return <ASMDashboard />;
  if (role === "rsm") return <RSMDashboard />;

  // Default: Store Manager
  return <StoreManagerDashboard />;
};

export default Index;
