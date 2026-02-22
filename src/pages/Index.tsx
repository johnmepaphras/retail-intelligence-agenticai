import {
  IndianRupee,
  ShoppingCart,
  Package,
  Target,
} from "lucide-react";
import KPICard from "@/components/dashboard/KPICard";
import AlertBadge from "@/components/dashboard/AlertBadge";
import ExceptionBanner from "@/components/dashboard/store-manager/ExceptionBanner";
import TargetAchievement from "@/components/dashboard/store-manager/TargetAchievement";
import SalesByBrand from "@/components/dashboard/store-manager/SalesByBrand";
import SalesBySaleType from "@/components/dashboard/store-manager/SalesBySaleType";
import StockAlertTable from "@/components/dashboard/store-manager/StockAlertTable";
import AIInsightCard from "@/components/dashboard/store-manager/AIInsightCard";
import { useAuth } from "@/contexts/AuthContext";

const Index = () => {
  const { currentPersona } = useAuth();
  const storeName = currentPersona?.scopeLabel || "Saibaba Colony Store";

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span>Perceiva</span>
        <span>/</span>
        <span className="text-foreground font-medium">Dashboard</span>
      </div>

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">
            {currentPersona?.greeting || "Good morning, Rajesh"}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {storeName} — Today's data as of 8:45 AM
          </p>
        </div>
        <div className="flex items-center gap-2">
          <AlertBadge level="danger" label="3 Critical Alerts" />
          <AlertBadge level="warning" label="5 Warnings" />
        </div>
      </div>

      {/* 1. Exception Banner */}
      <ExceptionBanner />

      {/* 2. KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          label="Today's Sales"
          value="₹2.29 Cr"
          trend={12}
          trendLabel="vs yesterday"
          sparklineData={[30, 45, 38, 52, 48, 65, 58]}
          icon={<IndianRupee className="h-5 w-5" />}
        />
        <KPICard
          label="MTD Sales"
          value="₹18.4L"
          trend={-39}
          trendLabel="vs target 61%"
          sparklineData={[20, 28, 35, 40, 45, 50, 52]}
          icon={<ShoppingCart className="h-5 w-5" />}
        />
        <KPICard
          label="MTD Qty"
          value="187 units"
          trend={8}
          trendLabel="vs LY"
          sparklineData={[40, 42, 48, 50, 55, 58, 60]}
          icon={<Package className="h-5 w-5" />}
        />
        <KPICard
          label="Stock Value"
          value="₹52.7L"
          trendLabel="1,247 units"
          sparklineData={[70, 72, 75, 73, 78, 80, 82]}
          icon={<Target className="h-5 w-5" />}
        />
      </div>

      {/* 3. Target Achievement */}
      <TargetAchievement />

      {/* 4. Two Column: Brand + Sale Type */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3">
          <SalesByBrand />
        </div>
        <div className="lg:col-span-2">
          <SalesBySaleType />
        </div>
      </div>

      {/* 5. Stock Alert Table */}
      <StockAlertTable />

      {/* 6. AI Insight Card */}
      <AIInsightCard />
    </div>
  );
};

export default Index;
