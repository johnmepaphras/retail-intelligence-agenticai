import KPICard from "@/components/dashboard/KPICard";
import DataTable from "@/components/dashboard/DataTable";
import TargetAchievementFilterBar from "@/components/dashboard/target-achievement/TargetAchievementFilterBar";
import SpeedometerGauge from "@/components/dashboard/target-achievement/SpeedometerGauge";
import CategoryBreakdown from "@/components/dashboard/target-achievement/CategoryBreakdown";
import Leaderboard from "@/components/dashboard/target-achievement/Leaderboard";
import BrandTargetSection from "@/components/dashboard/target-achievement/BrandTargetSection";

const breakdownData = [
  { entity: "Coimbatore Saibaba Colony", target: "₹18.4L", achieved: "₹17.2L", pct: 94, vsLy: "↑ 12%", projected: "₹19.5L", slab: "Band 3", trend: [60, 65, 70, 75, 80, 85, 90, 94] },
  { entity: "Tirupur Harvey Road", target: "₹15.2L", achieved: "₹13.8L", pct: 91, vsLy: "↑ 8%", projected: "₹15.8L", slab: "Band 3", trend: [55, 60, 68, 72, 78, 85, 88, 91] },
  { entity: "Salem I", target: "₹14.5L", achieved: "₹12.7L", pct: 88, vsLy: "↑ 5%", projected: "₹14.2L", slab: "Band 2", trend: [50, 58, 62, 68, 75, 80, 85, 88] },
  { entity: "Madurai Anna Nagar", target: "₹16.8L", achieved: "₹11.4L", pct: 68, vsLy: "↓ 2%", projected: "₹14.8L", slab: "Band 1", trend: [40, 45, 48, 52, 58, 62, 65, 68] },
  { entity: "Chennai T-Nagar", target: "₹22.5L", achieved: "₹9.2L", pct: 41, vsLy: "↓ 15%", projected: "₹13.5L", slab: "Band 1", trend: [20, 25, 28, 32, 35, 38, 40, 41] },
];

const TargetAchievementDashboard = () => {
  return (
    <div className="space-y-6 animate-fade-in-up pb-10">
      {/* Breadcrumb & Title */}
      <div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
          <span>Perceiva</span>
          <span>/</span>
          <span className="text-foreground font-medium">Target vs Achievement</span>
        </div>
        <h1 className="text-2xl font-bold text-foreground tracking-tight">Target vs Achievement Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Real-time target monitoring, leaderboards, and projected achievement.
        </p>
      </div>

      {/* Filter Bar */}
      <TargetAchievementFilterBar />

      {/* Hero Section */}
      <div className="grid grid-cols-1">
        <SpeedometerGauge 
          percentage={73} 
          labelMain="73%" 
          labelSub1="₹13.4L of ₹18.4L target achieved" 
          labelSub2="Projected: 89% by month end" 
        />
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-warning/50 bg-warning/10 p-5 flex flex-col justify-center animate-pulse">
          <p className="text-xs font-semibold uppercase tracking-wider text-warning-foreground mb-1">Days Remaining</p>
          <p className="text-3xl font-bold text-warning flex items-baseline gap-2">9 <span className="text-sm font-normal text-warning/80">days</span></p>
        </div>
        <KPICard label="Daily Run Rate Needed" value="₹55K/day" trendLabel="to hit target" />
        <KPICard label="Best Day This Month" value="₹2.29 Cr" trendLabel="(Feb 19)" />
        <KPICard label="Finance Attachment Rate" value="68%" trendLabel="Target: 75%" />
      </div>

      {/* Main Content Area (2 columns: Table/Categories + Leaderboard) */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Column (Table + Categories) */}
        <div className="xl:col-span-2 space-y-6">
          
          {/* Achievement Breakdown Table */}
          <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
            <div className="p-5 border-b border-border bg-muted/20">
              <h3 className="font-bold text-lg text-foreground">Achievement Breakdown</h3>
            </div>
            <div className="p-0">
              <DataTable
                data={breakdownData}
                columns={[
                  { key: "entity", label: "Entity" },
                  { key: "target", label: "Target" },
                  { key: "achieved", label: "Achieved" },
                  { 
                    key: "pct", 
                    label: "Achievement %",
                    render: (val) => {
                      const pct = val as number;
                      let colorClass = "bg-danger/10 text-danger border-danger/20";
                      if (pct >= 90) colorClass = "bg-success/10 text-success border-success/20";
                      else if (pct >= 70) colorClass = "bg-warning/10 text-warning border-warning/20";
                      
                      return (
                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${colorClass}`}>
                          {pct}%
                        </span>
                      );
                    }
                  },
                  { 
                    key: "vsLy", 
                    label: "vs LY",
                    render: (val) => {
                      const str = String(val);
                      return <span className={`font-medium ${str.includes('↑') ? 'text-success' : 'text-danger'}`}>{str}</span>;
                    }
                  },
                  { key: "projected", label: "Projected" },
                  { 
                    key: "slab", 
                    label: "Incentive Slab",
                    render: (val) => (
                      <span className="px-2 py-1 rounded-md text-xs font-medium bg-muted text-muted-foreground border border-border">
                        {String(val)}
                      </span>
                    )
                  },
                ]}
              />
            </div>
          </div>

          {/* Category Breakdown */}
          <CategoryBreakdown />
        </div>

        {/* Right Column (Leaderboard) */}
        <div className="xl:col-span-1 h-full">
          <Leaderboard />
        </div>
      </div>

      {/* Brand Target Section */}
      <BrandTargetSection />
    </div>
  );
};

export default TargetAchievementDashboard;
