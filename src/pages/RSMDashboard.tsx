import {
  IndianRupee,
  Users,
  Package,
  CreditCard,
  ArrowLeftRight,
} from "lucide-react";
import KPICard from "@/components/dashboard/KPICard";
import AlertBadge from "@/components/dashboard/AlertBadge";
import StorePerformanceTable from "@/components/dashboard/asm/StorePerformanceTable";
import BrandPerformanceChart from "@/components/dashboard/asm/BrandPerformanceChart";
import CityContributionChart from "@/components/dashboard/asm/CityContributionChart";
import Leaderboard from "@/components/dashboard/asm/Leaderboard";
import PendingActions from "@/components/dashboard/asm/PendingActions";
import AIInsightCard from "@/components/dashboard/store-manager/AIInsightCard";
import { useAuth } from "@/contexts/AuthContext";

const asmData = [
  { rank: 1, name: "Priya Sharma — Coimbatore", achievement: 88 },
  { rank: 2, name: "Amit Verma — Madurai", achievement: 85 },
  { rank: 3, name: "Deepa R — Salem", achievement: 82 },
];

const asmBottom = [
  { rank: 4, name: "Karthik S — Trichy", achievement: 64, isBottom: true },
  { rank: 5, name: "Ramesh M — Tirunelveli", achievement: 58, isBottom: true },
  { rank: 6, name: "Sunil P — Erode", achievement: 55, isBottom: true },
];

const RSMDashboard = () => {
  const { currentPersona } = useAuth();

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span>Perceiva</span>
        <span>/</span>
        <span className="text-foreground font-medium">Regional Dashboard</span>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">
            {currentPersona?.greeting || "Good morning, Vikram"}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {currentPersona?.scopeLabel || "Tamil Nadu — 42 Stores"} — Today's data as of 8:45 AM
          </p>
        </div>
        <div className="flex items-center gap-2">
          <AlertBadge level="danger" label="5 Stores Critical" />
          <AlertBadge level="warning" label="8 Pending Transfers" />
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <KPICard
          label="Regional MTD Sales"
          value="₹8.42 Cr"
          trend={-18}
          trendLabel="vs target 82%"
          sparklineData={[40, 50, 58, 65, 70, 75, 82]}
          icon={<IndianRupee className="h-5 w-5" />}
        />
        <KPICard
          label="ASMs On Track"
          value="4 of 6"
          icon={<Users className="h-5 w-5" />}
        />
        <KPICard
          label="Regional Stock Value"
          value="₹18.6 Cr"
          sparklineData={[80, 82, 78, 85, 83, 80, 82]}
          icon={<Package className="h-5 w-5" />}
        />
        <KPICard
          label="Avg Finance Attachment"
          value="72%"
          trend={3}
          trendLabel="vs LM"
          icon={<CreditCard className="h-5 w-5" />}
        />
        <KPICard
          label="Pending Transfers"
          value="8 requests"
          icon={<ArrowLeftRight className="h-5 w-5" />}
        />
      </div>

      {/* ASM Performance Table (reusing store table structure with different title) */}
      <StorePerformanceTable title="ASM Performance — MTD" />

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3">
          <BrandPerformanceChart />
        </div>
        <div className="lg:col-span-2">
          <CityContributionChart />
        </div>
      </div>

      {/* Leaderboard + Pending */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Leaderboard
          title="ASM Rankings — This Month"
          topEntries={asmData}
          bottomEntries={asmBottom}
          entityLabel="ASM"
        />
        <PendingActions title="Pending Regional Transfers" />
      </div>

      {/* AI Insight */}
      <AIInsightCard />
    </div>
  );
};

export default RSMDashboard;
