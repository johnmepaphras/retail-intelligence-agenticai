import {
  TrendingUp,
  Package,
  Target,
  IndianRupee,
  ShoppingCart,
  Users,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import KPICard from "@/components/dashboard/KPICard";
import AlertBadge from "@/components/dashboard/AlertBadge";
import ProgressBar from "@/components/dashboard/ProgressBar";
import TabGroup from "@/components/dashboard/TabGroup";
import ChartWrapper from "@/components/dashboard/ChartWrapper";
import FilterBar from "@/components/dashboard/FilterBar";
import DataTable from "@/components/dashboard/DataTable";

// Sample data
const salesTrend = [
  { name: "Mon", value: 42 },
  { name: "Tue", value: 58 },
  { name: "Wed", value: 45 },
  { name: "Thu", value: 72 },
  { name: "Fri", value: 68 },
  { name: "Sat", value: 95 },
  { name: "Sun", value: 82 },
];

const categoryData = [
  { name: "Mobile", value: 42 },
  { name: "Accessories", value: 18 },
  { name: "Television", value: 15 },
  { name: "Laptop", value: 12 },
  { name: "AC", value: 8 },
  { name: "Others", value: 5 },
];

const pieColors = [
  "hsl(179, 79%, 27%)",
  "hsl(214, 59%, 26%)",
  "hsl(33, 100%, 44%)",
  "hsl(149, 64%, 29%)",
  "hsl(6, 63%, 46%)",
  "hsl(214, 25%, 60%)",
];

const storeData = [
  { store: "T. Nagar", sales: 1245000, target: 1500000, achievement: 83, manager: "Rajesh K" },
  { store: "Anna Nagar", sales: 980000, target: 1200000, achievement: 82, manager: "Priya S" },
  { store: "Velachery", sales: 1520000, target: 1400000, achievement: 109, manager: "Kumar V" },
  { store: "Adyar", sales: 670000, target: 1000000, achievement: 67, manager: "Sita R" },
  { store: "Porur", sales: 890000, target: 1100000, achievement: 81, manager: "Arun M" },
];

const monthlyTrend = [
  { month: "Sep", sales: 4.2 },
  { month: "Oct", sales: 5.8 },
  { month: "Nov", sales: 6.1 },
  { month: "Dec", sales: 8.4 },
  { month: "Jan", sales: 5.9 },
  { month: "Feb", sales: 6.5 },
];

const filters = [
  {
    id: "period",
    label: "Period",
    options: [
      { label: "Yesterday", value: "yesterday" },
      { label: "MTD", value: "mtd" },
      { label: "YTD", value: "ytd" },
    ],
  },
  {
    id: "city",
    label: "City",
    options: [
      { label: "Chennai", value: "chennai" },
      { label: "Bangalore", value: "bangalore" },
      { label: "Hyderabad", value: "hyderabad" },
    ],
  },
  {
    id: "brand",
    label: "Brand",
    options: [
      { label: "Samsung", value: "samsung" },
      { label: "Apple", value: "apple" },
      { label: "Vivo", value: "vivo" },
      { label: "OnePlus", value: "oneplus" },
    ],
  },
];

const Index = () => {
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
          <h1 className="text-2xl font-bold text-foreground tracking-tight">Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Real-time overview — February 2026
          </p>
        </div>
        <div className="flex items-center gap-2">
          <AlertBadge level="danger" label="3 Critical Alerts" />
          <AlertBadge level="warning" label="5 Warnings" />
        </div>
      </div>

      {/* Filters */}
      <FilterBar filters={filters} />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          label="Total Sales (MTD)"
          value="₹2.34 Cr"
          trend={12.5}
          trendLabel="vs LYMTD"
          sparklineData={[30, 45, 38, 52, 48, 65, 58]}
          icon={<IndianRupee className="h-5 w-5" />}
        />
        <KPICard
          label="Units Sold"
          value="4,892"
          trend={-3.2}
          trendLabel="vs LYMTD"
          sparklineData={[60, 55, 48, 52, 45, 40, 42]}
          icon={<ShoppingCart className="h-5 w-5" />}
        />
        <KPICard
          label="Stock Value"
          value="₹8.7 Cr"
          trend={5.1}
          sparklineData={[70, 72, 75, 73, 78, 80, 82]}
          icon={<Package className="h-5 w-5" />}
        />
        <KPICard
          label="Target Achievement"
          value="78%"
          trend={-8}
          trendLabel="gap"
          sparklineData={[65, 68, 72, 70, 75, 78, 78]}
          icon={<Target className="h-5 w-5" />}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <ChartWrapper
          title="Daily Sales Trend"
          subtitle="This week vs last week"
          onDownload={() => {}}
        >
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 88%)" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="hsl(214, 15%, 46%)" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(214, 15%, 46%)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(0, 0%, 100%)",
                    border: "1px solid hsl(214, 20%, 88%)",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="value" fill="hsl(179, 79%, 27%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartWrapper>

        <ChartWrapper title="Category Mix" subtitle="Sales distribution by section">
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {categoryData.map((_, i) => (
                    <Cell key={i} fill={pieColors[i % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(0, 0%, 100%)",
                    border: "1px solid hsl(214, 20%, 88%)",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-3 mt-2">
            {categoryData.map((cat, i) => (
              <div key={cat.name} className="flex items-center gap-1.5 text-xs">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: pieColors[i] }} />
                <span className="text-muted-foreground">{cat.name}</span>
                <span className="font-semibold text-foreground">{cat.value}%</span>
              </div>
            ))}
          </div>
        </ChartWrapper>

        <ChartWrapper title="Monthly Trend" subtitle="Sales in ₹ Cr — Last 6 months">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 88%)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(214, 15%, 46%)" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(214, 15%, 46%)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(0, 0%, 100%)",
                    border: "1px solid hsl(214, 20%, 88%)",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="sales"
                  stroke="hsl(214, 59%, 26%)"
                  strokeWidth={2}
                  dot={{ fill: "hsl(214, 59%, 26%)", r: 4 }}
                  activeDot={{ r: 6, fill: "hsl(179, 79%, 27%)" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartWrapper>
      </div>

      {/* Tabs + Table */}
      <div>
        <TabGroup
          tabs={[
            { id: "stores", label: "Store Performance", count: 5 },
            { id: "brands", label: "Brand Performance" },
            { id: "asm", label: "ASM Ranking" },
          ]}
        />

        <div className="mt-4">
          <DataTable
            columns={[
              { key: "store", label: "Store", sortable: true },
              { key: "manager", label: "Manager", sortable: true },
              {
                key: "sales",
                label: "Sales (MTD)",
                sortable: true,
                render: (v) => `₹${((v as number) / 100000).toFixed(1)}L`,
              },
              {
                key: "target",
                label: "Target",
                sortable: true,
                render: (v) => `₹${((v as number) / 100000).toFixed(1)}L`,
              },
              {
                key: "achievement",
                label: "Achievement",
                sortable: true,
                render: (v) => (
                  <div className="w-32">
                    <ProgressBar value={v as number} size="sm" />
                  </div>
                ),
              },
            ]}
            data={storeData}
          />
        </div>
      </div>
    </div>
  );
};

export default Index;