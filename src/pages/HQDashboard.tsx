import LiveTicker from "@/components/dashboard/hq-dashboard/LiveTicker";
import KPICard from "@/components/dashboard/KPICard";
import NationalMap from "@/components/dashboard/hq-dashboard/NationalMap";
import RegionalPerformanceTable from "@/components/dashboard/hq-dashboard/RegionalPerformanceTable";
import TopBottomStores from "@/components/dashboard/hq-dashboard/TopBottomStores";
import BrandPerformanceCards from "@/components/dashboard/hq-dashboard/BrandPerformanceCards";
import StockIntelligencePanel from "@/components/dashboard/hq-dashboard/StockIntelligencePanel";
import ExecutiveAISummary from "@/components/dashboard/hq-dashboard/ExecutiveAISummary";

const HQDashboard = () => {
  return (
    <div className="space-y-6 animate-fade-in-up pb-10 -mt-6">
      {/* Full width bleed for Ticker */}
      <div className="-mx-4 sm:-mx-6 lg:-mx-8 mb-6">
        <LiveTicker />
      </div>

      {/* Hero KPI Row (6 cards) */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <KPICard label="National MTD Sales" value="₹22.9 Cr" trendLabel="vs target 78%" />
        <KPICard label="YTD Sales" value="₹7.06 Cr" trendLabel="vs LY ₹5.74 Cr" trend={23} />
        
        <div className="rounded-xl border border-border bg-card p-5 flex flex-col justify-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Total Stock Value</p>
          <p className="text-xl font-bold text-foreground">₹52.8 Cr</p>
          <p className="text-xs font-medium text-danger mt-1 bg-danger/10 px-2 py-0.5 rounded inline-block w-max border border-danger/20">Ageing Risk: ₹8.4 Cr</p>
        </div>

        <KPICard label="Finance Attachment" value="71%" trendLabel="Target: 75%" />
        <KPICard label="Stores On Track" value="61 of 83" trendLabel="74%" />
        
        <div className="rounded-xl border border-border bg-card p-5 flex flex-col justify-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Working Capital</p>
          <p className="text-xl font-bold text-foreground">₹52.8 Cr</p>
          <p className="text-xs font-medium text-warning mt-1 bg-warning/10 px-2 py-0.5 rounded inline-block w-max border border-warning/20">DSI: 184 days</p>
        </div>
      </div>

      {/* National Map */}
      <NationalMap />

      {/* Two Column - Performance Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 h-[450px]">
          <RegionalPerformanceTable />
        </div>
        <div className="lg:col-span-5 h-[450px]">
          <TopBottomStores />
        </div>
      </div>

      {/* Brand Performance Section */}
      <BrandPerformanceCards />

      {/* Stock Intelligence Panel */}
      <StockIntelligencePanel />

      {/* Executive AI Summary */}
      <ExecutiveAISummary />
    </div>
  );
};

export default HQDashboard;
