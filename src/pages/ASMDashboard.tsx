import {
  IndianRupee,
  Store,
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

const ASMDashboard = () => {
  const { currentPersona } = useAuth();

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span>Perceiva</span>
        <span>/</span>
        <span className="text-foreground font-medium">Cluster Dashboard</span>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">
            {currentPersona?.greeting || "Good morning, Priya"}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {currentPersona?.scopeLabel || "Coimbatore Cluster — 11 Stores"} — Today's data as of 8:45 AM
          </p>
        </div>
        <div className="flex items-center gap-2">
          <AlertBadge level="danger" label="2 Stores Critical" />
          <AlertBadge level="warning" label="3 Pending Transfers" />
        </div>
      </div>

      {/* 1. KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <KPICard
          label="Cluster MTD Sales"
          value="₹1.84 Cr"
          trend={-27}
          trendLabel="vs target 73%"
          sparklineData={[30, 40, 48, 55, 60, 65, 73]}
          icon={<IndianRupee className="h-5 w-5" />}
        />
        <KPICard
          label="Stores On Track"
          value="6 of 11"
          icon={<Store className="h-5 w-5" />}
        />
        <KPICard
          label="Cluster Stock Value"
          value="₹4.2 Cr"
          sparklineData={[80, 82, 78, 85, 83, 80, 82]}
          icon={<Package className="h-5 w-5" />}
        />
        <KPICard
          label="Avg Finance Attachment"
          value="68%"
          trend={5}
          trendLabel="vs LM"
          icon={<CreditCard className="h-5 w-5" />}
        />
        <KPICard
          label="Pending Transfers"
          value="3 requests"
          icon={<ArrowLeftRight className="h-5 w-5" />}
        />
      </div>

      {/* 2. Store Performance Table */}
      <StorePerformanceTable />

      {/* 3. Two Column Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3">
          <BrandPerformanceChart />
        </div>
        <div className="lg:col-span-2">
          <CityContributionChart />
        </div>
      </div>

      {/* 4. Leaderboard + Pending Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Leaderboard />
        <PendingActions />
      </div>

      {/* 5. AI Insight */}
      <AIInsightCard />
    </div>
  );
};

export default ASMDashboard;
