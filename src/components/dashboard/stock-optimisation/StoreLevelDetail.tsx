interface Props {
  selectedModelId: string | null;
}

const StoreLevelDetail = ({ selectedModelId }: Props) => {
  if (!selectedModelId) return null;

  // Mock data specific to a selected model
  const excessStores = [
    { id: "s1", store: "Tirupur Harvey Road", supply: 45, optQty: 20, excess: 25 },
    { id: "s2", store: "Salem I", supply: 30, optQty: 10, excess: 20 },
    { id: "s3", store: "Madurai Anna Nagar", supply: 25, optQty: 10, excess: 15 },
  ];

  const procurementStores = [
    { id: "p1", store: "Erode IV", demand: 50, optQty: 20, yetToProcure: 30 },
    { id: "p2", store: "Chennai T-Nagar", demand: 40, optQty: 15, yetToProcure: 25 },
    { id: "p3", store: "Coimbatore RS Puram", demand: 35, optQty: 10, yetToProcure: 25 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6 animate-fade-in-up">
      {/* Left: Storelevel Excess Summary */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="p-4 border-b border-border bg-muted/20">
          <h2 className="text-lg font-semibold text-foreground">Storelevel — Excess Summary</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 border-b border-border text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3">From Store</th>
                <th className="px-4 py-3">Total Supply</th>
                <th className="px-4 py-3">Opt Qty</th>
                <th className="px-4 py-3">Excess Stock</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {excessStores.map((row) => (
                <tr key={row.id} className="transition-colors hover:bg-muted/30">
                  <td className="px-4 py-3 font-medium text-foreground">{row.store}</td>
                  <td className="px-4 py-3">{row.supply}</td>
                  <td className="px-4 py-3 text-accent font-medium">{row.optQty}</td>
                  <td className="px-4 py-3 text-danger font-bold">{row.excess}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right: Storelevel Procurement */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="p-4 border-b border-border bg-muted/20">
          <h2 className="text-lg font-semibold text-foreground">Storelevel — Procurement</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 border-b border-border text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3">To Store</th>
                <th className="px-4 py-3">Total Demand</th>
                <th className="px-4 py-3">Opt Qty</th>
                <th className="px-4 py-3">Yet to Procure</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {procurementStores.map((row) => (
                <tr key={row.id} className="transition-colors hover:bg-muted/30">
                  <td className="px-4 py-3 font-medium text-foreground">{row.store}</td>
                  <td className="px-4 py-3">{row.demand}</td>
                  <td className="px-4 py-3 text-accent font-medium">{row.optQty}</td>
                  <td className="px-4 py-3 font-bold">{row.yetToProcure}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StoreLevelDetail;
