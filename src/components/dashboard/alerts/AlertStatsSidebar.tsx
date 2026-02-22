import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const statsData = [
  { name: "Critical", value: 3, color: "#C0392B" },
  { name: "Warning", value: 8, color: "#E07B00" },
  { name: "Info", value: 12, color: "#0E7C7B" },
  { name: "Achieved", value: 5, color: "#1A7A4A" },
];

const categoryData = [
  { label: "Stock Alerts", count: 6 },
  { label: "Target Alerts", count: 4 },
  { label: "Sales Alerts", count: 3 },
  { label: "AI Insights", count: 15 },
];

const AlertStatsSidebar = () => {
  return (
    <div className="space-y-6">
      {/* This Week's Alerts */}
      <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
        <h3 className="font-bold text-base text-foreground mb-4">This Week's Alerts</h3>
        
        <div className="h-48 relative mb-2">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={statsData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
              >
                {statsData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px', fontSize: '12px' }}
                itemStyle={{ color: 'hsl(var(--foreground))' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-3xl font-bold text-foreground">28</span>
            <span className="text-xs text-muted-foreground font-medium">Total Alerts</span>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mt-4">
          {statsData.map(stat => (
            <div key={stat.name} className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: stat.color }} />
              <span className="text-xs font-medium text-foreground">{stat.name} ({stat.value})</span>
            </div>
          ))}
        </div>
      </div>

      {/* Alerts by Category */}
      <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
        <h3 className="font-bold text-base text-foreground mb-4">Alerts by Category</h3>
        <div className="space-y-3">
          {categoryData.map((item, i) => (
            <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-muted/30 border border-border/50">
              <span className="text-sm font-medium text-foreground">{item.label}</span>
              <span className="text-sm font-bold bg-background px-2 py-0.5 rounded border border-border text-muted-foreground">{item.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Response Rate */}
      <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
        <h3 className="font-bold text-base text-foreground mb-2">Response Rate</h3>
        <p className="text-sm text-muted-foreground mb-4">You've acted on <strong className="text-foreground">68%</strong> of alerts this month</p>
        
        <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
          <div className="h-full bg-accent rounded-full" style={{ width: "68%" }} />
        </div>
        
        <div className="flex justify-between mt-2 text-xs font-medium text-muted-foreground">
          <span>0%</span>
          <span>Target: 80%</span>
          <span>100%</span>
        </div>
      </div>
    </div>
  );
};

export default AlertStatsSidebar;
