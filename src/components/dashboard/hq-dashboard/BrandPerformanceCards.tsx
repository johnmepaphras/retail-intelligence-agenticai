import { TrendingUp, TrendingDown } from "lucide-react";

const brandData = [
  { name: "Samsung", sales: "₹6.97 Cr", ach: 103, vsLy: "↑14%", rank: "#1" },
  { name: "Apple", sales: "₹4.47 Cr", ach: 94, vsLy: "↑8%", rank: "#2" },
  { name: "Vivo", sales: "₹3.64 Cr", ach: 87, vsLy: "↑22%", rank: "#3" },
  { name: "Oppo", sales: "₹3.12 Cr", ach: 82, vsLy: "↑5%", rank: "#4" },
  { name: "Xiaomi", sales: "₹2.88 Cr", ach: 68, vsLy: "↓3%", rank: "#5" },
];

const BrandPerformanceCards = () => {
  return (
    <div className="space-y-4">
      <h3 className="font-bold text-lg text-foreground">Brand Dashboard — National</h3>
      
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin">
        {brandData.map((brand) => {
          let borderColor = "border-border";
          let bgClass = "bg-card";
          
          if (brand.ach >= 100) {
            borderColor = "border-success/30";
            bgClass = "bg-success/5";
          } else if (brand.ach < 70) {
            borderColor = "border-danger/30";
            bgClass = "bg-danger/5";
          }

          return (
            <div key={brand.name} className={`shrink-0 w-64 rounded-xl border ${borderColor} ${bgClass} p-4 shadow-sm`}>
              <div className="flex justify-between items-start mb-3">
                <h4 className="font-bold text-lg text-foreground tracking-tight">{brand.name}</h4>
                <span className="text-xl font-black text-muted-foreground/30">{brand.rank}</span>
              </div>
              
              <div className="space-y-2">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">MTD Sales</p>
                  <p className="text-xl font-bold">{brand.sales}</p>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">vs Target</span>
                  <span className={`font-bold ${brand.ach >= 90 ? 'text-success' : brand.ach >= 70 ? 'text-warning' : 'text-danger'}`}>
                    {brand.ach}%
                  </span>
                </div>
                
                <div className="flex items-center justify-between text-sm pt-2 border-t border-border/50">
                  <span className="text-muted-foreground">vs LY</span>
                  <span className={`font-medium flex items-center ${brand.vsLy.includes('↑') ? 'text-success' : 'text-danger'}`}>
                    {brand.vsLy.includes('↑') ? <TrendingUp className="w-3.5 h-3.5 mr-1" /> : <TrendingDown className="w-3.5 h-3.5 mr-1" />}
                    {brand.vsLy.replace(/[↑↓]/, '')}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BrandPerformanceCards;
