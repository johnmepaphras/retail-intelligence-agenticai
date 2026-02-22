import DataTable from "@/components/dashboard/DataTable";

const transferHistoryData = [
  {
    date: "18 Feb 2026",
    model: "iPhone 16-128GB",
    from: "Tirupur Harvey Road",
    to: "Erode IV",
    qty: 43,
    status: "Completed",
    erpRef: "TRF-2024-0291",
  },
  {
    date: "17 Feb 2026",
    model: "N130",
    from: "Salem I",
    to: "Madurai Anna Nagar",
    qty: 120,
    status: "Completed",
    erpRef: "TRF-2024-0288",
  },
  {
    date: "15 Feb 2026",
    model: "Y400/8/128GB5G",
    from: "Chennai T-Nagar",
    to: "Coimbatore RS Puram",
    qty: 50,
    status: "Pending",
    erpRef: "TRF-2024-0275",
  },
];

const TransferHistoryTab = () => {
  return (
    <div className="space-y-4 animate-fade-in-up mt-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-foreground">Transfer History</h2>
        <span className="text-sm text-muted-foreground">Showing last 30 days</span>
      </div>

      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <DataTable
          data={transferHistoryData}
          columns={[
            { key: "date", label: "Date" },
            { key: "model", label: "Model" },
            { key: "from", label: "From Store" },
            { key: "to", label: "To Store" },
            { key: "qty", label: "Qty" },
            {
              key: "status",
              label: "Status",
              render: (val) => (
                <span
                  className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    val === "Completed"
                      ? "bg-success/10 text-success"
                      : val === "Pending"
                      ? "bg-warning/10 text-warning"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {String(val)}
                </span>
              ),
            },
            { key: "erpRef", label: "ERP Ref" },
          ]}
        />
      </div>
    </div>
  );
};

export default TransferHistoryTab;
