import KPICard from "@/components/dashboard/KPICard";
import DataTable from "@/components/dashboard/DataTable";

const bySectionData = [
  { section: "Accessories", qty: "74,990", value: "₹12.4 Cr", valuePct: 23 },
  { section: "Mobile", qty: "26,847", value: "₹28.1 Cr", valuePct: 53 },
  { section: "Others", qty: "3,210", value: "₹1.2 Cr", valuePct: 2 },
  { section: "Smart Watches", qty: "1,540", value: "₹3.4 Cr", valuePct: 6 },
  { section: "IT Product", qty: "890", value: "₹4.5 Cr", valuePct: 8 },
  { section: "Television", qty: "450", value: "₹2.1 Cr", valuePct: 4 },
];

const byAgeingData = [
  { bucket: "Upto 1 week", qty: "15,200", value: "₹8.4 Cr", valuePct: 16, status: "green" },
  { bucket: "1-2 weeks", qty: "12,400", value: "₹7.1 Cr", valuePct: 13, status: "green" },
  { bucket: "2-3 weeks", qty: "9,800", value: "₹5.2 Cr", valuePct: 10, status: "green" },
  { bucket: "3-4 weeks", qty: "8,500", value: "₹4.8 Cr", valuePct: 9, status: "green" },
  { bucket: "1-3 Months", qty: "28,400", value: "₹14.2 Cr", valuePct: 27, status: "amber" },
  { bucket: "3-6 Months", qty: "18,200", value: "₹8.1 Cr", valuePct: 15, status: "red" },
  { bucket: "6-9 Months", qty: "8,400", value: "₹3.2 Cr", valuePct: 6, status: "red" },
  { bucket: ">1 Year", qty: "6,841", value: "₹1.77 Cr", valuePct: 4, status: "red" },
];

const byPriceBucketData = [
  { bucket: "0-3000", qty: "45,200", value: "₹8.4 Cr", valuePct: 16 },
  { bucket: "3001-5000", qty: "22,400", value: "₹9.1 Cr", valuePct: 17 },
  { bucket: "5001-8000", qty: "15,800", value: "₹10.2 Cr", valuePct: 19 },
  { bucket: "8001-10000", qty: "8,500", value: "₹7.8 Cr", valuePct: 15 },
  { bucket: "10001-15000", qty: "6,400", value: "₹8.2 Cr", valuePct: 16 },
  { bucket: "15001-20000", qty: "4,200", value: "₹7.1 Cr", valuePct: 13 },
  { bucket: ">40000", qty: "5,241", value: "₹1.97 Cr", valuePct: 4 },
];

const byCityData = [
  { city: "Coimbatore", qty: "32,400", value: "₹18.4 Cr", valuePct: 35 },
  { city: "Chennai", qty: "28,200", value: "₹15.1 Cr", valuePct: 29 },
  { city: "Madurai", qty: "15,800", value: "₹8.2 Cr", valuePct: 15 },
  { city: "Salem", qty: "12,500", value: "₹6.8 Cr", valuePct: 13 },
];

const byBranchData = [
  { branch: "Saibaba Colony", qty: "12,400", value: "₹8.4 Cr", valuePct: 16 },
  { branch: "RS Puram", qty: "9,200", value: "₹6.1 Cr", valuePct: 11 },
  { branch: "Gandhipuram", qty: "8,800", value: "₹5.2 Cr", valuePct: 10 },
  { branch: "T-Nagar", qty: "8,500", value: "₹4.8 Cr", valuePct: 9 },
];

const byBrandData = [
  { brand: "Samsung", qty: "35,200", value: "₹18.4 Cr", valuePct: 35 },
  { brand: "Apple", qty: "12,400", value: "₹15.1 Cr", valuePct: 29 },
  { brand: "Vivo", qty: "18,800", value: "₹8.2 Cr", valuePct: 15 },
  { brand: "Oppo", qty: "15,500", value: "₹6.8 Cr", valuePct: 13 },
];

const renderBar = (pct: number, colorClass: string = "bg-accent") => (
  <div className="flex items-center gap-2">
    <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
      <div className={`h-full ${colorClass}`} style={{ width: `${pct}%` }} />
    </div>
    <span className="text-xs min-w-[3ch]">{pct}%</span>
  </div>
);

const getAgeingColor = (status: string, isHighest: boolean) => {
  if (status === "green") return "bg-success/10 text-success";
  if (status === "amber") return "bg-warning/10 text-warning";
  if (status === "red") return "bg-danger/10 text-danger font-medium";
  return "";
};

const AllInOneTab = () => {
  return (
    <div className="space-y-6">
      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <KPICard label="Total Quantity" value="1,07,741" />
        <KPICard label="Total Value" value="₹52.77 Cr" />
        <KPICard label="No. of Shops" value="83" />
        <KPICard label="Total Brands" value="138" />
        <KPICard label="Total Items" value="8,230" />
        <div className="rounded-xl border border-warning/50 bg-warning/10 p-5 flex flex-col justify-center">
          <p className="metric-label text-warning-foreground">Overall Age (days)</p>
          <p className="metric-value mt-1 text-warning">184.57</p>
        </div>
      </div>

      {/* Main Grid - 3 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* BY SECTION */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">By Section</h3>
          <DataTable
            data={bySectionData}
            columns={[
              { key: "section", label: "Section" },
              { key: "qty", label: "Qty" },
              { key: "value", label: "Value" },
              { key: "valuePct", label: "Value %", render: (v) => renderBar(v as number) },
            ]}
          />
        </div>

        {/* BY AGEING */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">By Ageing</h3>
          <div className="rounded-xl border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 border-b border-border text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3">Age Bucket</th>
                    <th className="px-4 py-3">Qty</th>
                    <th className="px-4 py-3">Value</th>
                    <th className="px-4 py-3">Value %</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {byAgeingData.map((row, i) => {
                    const isHighest = row.bucket === "1-3 Months";
                    return (
                      <tr key={i} className={`${getAgeingColor(row.status, isHighest)} ${isHighest ? "border-l-2 border-l-warning" : ""} ${row.status === 'red' ? 'bg-danger/20' : ''}`}>
                        <td className="px-4 py-3 flex items-center gap-2">
                          {row.status === "red" && <span className="w-2 h-2 rounded-full bg-danger animate-pulse" />}
                          <span className={isHighest ? "font-bold" : ""}>{row.bucket}</span>
                        </td>
                        <td className="px-4 py-3">{row.qty}</td>
                        <td className="px-4 py-3">{row.value}</td>
                        <td className="px-4 py-3">
                          {renderBar(row.valuePct, row.status === "green" ? "bg-success" : row.status === "amber" ? "bg-warning" : "bg-danger")}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* BY PRICE BUCKET */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">By Price Bucket</h3>
          <DataTable
            data={byPriceBucketData}
            columns={[
              { key: "bucket", label: "Price Range" },
              { key: "qty", label: "Qty" },
              { key: "value", label: "Value" },
              { key: "valuePct", label: "Value %", render: (v) => renderBar(v as number) },
            ]}
          />
        </div>
      </div>

      {/* Second Row - 3 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">By City</h3>
          <DataTable
            data={byCityData}
            columns={[
              { key: "city", label: "City" },
              { key: "qty", label: "Qty" },
              { key: "value", label: "Value" },
              { key: "valuePct", label: "Value %", render: (v) => renderBar(v as number, "bg-indigo-500") },
            ]}
          />
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">By Branch</h3>
          <DataTable
            data={byBranchData}
            columns={[
              { key: "branch", label: "Branch" },
              { key: "qty", label: "Qty" },
              { key: "value", label: "Value" },
              { key: "valuePct", label: "Value %", render: (v) => renderBar(v as number, "bg-emerald-500") },
            ]}
          />
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">By Brand</h3>
          <DataTable
            data={byBrandData}
            columns={[
              { key: "brand", label: "Brand" },
              { key: "qty", label: "Qty" },
              { key: "value", label: "Value" },
              { key: "valuePct", label: "Value %", render: (v) => renderBar(v as number, "bg-sky-500") },
            ]}
          />
        </div>
      </div>
    </div>
  );
};

export default AllInOneTab;
