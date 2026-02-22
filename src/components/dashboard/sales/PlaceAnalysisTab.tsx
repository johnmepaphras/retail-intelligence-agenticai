import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

/* ── Map pins ── */
const storeLocations = [
  { name: "Chennai Central", lat: 13.08, lng: 80.27, sales: 28.4, achievement: 95, city: "Chennai" },
  { name: "Coimbatore SBC", lat: 11.0, lng: 76.96, sales: 18.4, achievement: 84, city: "Coimbatore" },
  { name: "Madurai Main", lat: 9.92, lng: 78.12, sales: 15.2, achievement: 72, city: "Madurai" },
  { name: "Trichy Hub", lat: 10.79, lng: 78.69, sales: 12.8, achievement: 68, city: "Trichy" },
  { name: "Salem Town", lat: 11.65, lng: 78.16, sales: 8.9, achievement: 58, city: "Salem" },
  { name: "Tirupur Main", lat: 11.11, lng: 77.34, sales: 21.3, achievement: 97, city: "Tirupur" },
  { name: "Erode Central", lat: 11.34, lng: 77.72, sales: 16.7, achievement: 93, city: "Erode" },
  { name: "Vellore", lat: 12.92, lng: 79.13, sales: 10.5, achievement: 76, city: "Vellore" },
];

const getPinColor = (ach: number) => {
  if (ach >= 90) return "text-success";
  if (ach >= 70) return "text-warning";
  return "text-danger";
};

const getPinSize = (sales: number) => {
  if (sales > 20) return "h-7 w-7";
  if (sales > 12) return "h-5 w-5";
  return "h-4 w-4";
};

/* ── City table ── */
const cityData = [
  { city: "Chennai", y2026: 52.8, y2025: 46.2, y2024: 41.5, y2023: 36.8, y2022: 30.2 },
  { city: "Coimbatore", y2026: 38.4, y2025: 34.1, y2024: 30.8, y2023: 26.2, y2022: 22.1 },
  { city: "Madurai", y2026: 28.6, y2025: 25.8, y2024: 22.4, y2023: 19.6, y2022: 16.8 },
  { city: "Tirupur", y2026: 24.2, y2025: 20.5, y2024: 18.1, y2023: 15.4, y2022: 12.8 },
  { city: "Trichy", y2026: 18.9, y2025: 17.2, y2024: 15.6, y2023: 13.1, y2022: 11.2 },
  { city: "Salem", y2026: 14.2, y2025: 13.8, y2024: 12.1, y2023: 10.5, y2022: 8.9 },
  { city: "Erode", y2026: 16.7, y2025: 14.2, y2024: 12.8, y2023: 10.8, y2022: 9.1 },
];
const maxCity = Math.max(...cityData.map((d) => d.y2026));

/* ── Section / Brand ── */
const sectionData = [
  { name: "Mobile", q1: 42.5, q2: 48.2, q3: 52.1, q4: 0 },
  { name: "Accessories", q1: 8.2, q2: 9.1, q3: 10.4, q4: 0 },
  { name: "Tablets", q1: 5.8, q2: 6.4, q3: 7.2, q4: 0 },
  { name: "Wearables", q1: 3.2, q2: 4.1, q3: 5.5, q4: 0 },
];

const brandData = [
  { name: "Samsung", y2026: 48.2, y2025: 42.1, y2024: 38.5 },
  { name: "Apple", y2026: 35.8, y2025: 30.4, y2024: 26.2 },
  { name: "Vivo", y2026: 22.4, y2025: 19.8, y2024: 17.1 },
  { name: "Oppo", y2026: 18.6, y2025: 16.2, y2024: 14.8 },
  { name: "Xiaomi", y2026: 15.2, y2025: 14.8, y2024: 13.2 },
];
const maxBrand = Math.max(...brandData.map((d) => d.y2026));

const PlaceAnalysisTab = () => {
  const [selectedStore, setSelectedStore] = useState<(typeof storeLocations)[0] | null>(null);

  return (
    <div className="space-y-6">
      {/* Map + City Table */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Map */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Store Locations — Tamil Nadu</h3>
          <div className="relative h-80 bg-muted/20 rounded-lg overflow-hidden">
            {/* Simplified map outline */}
            <svg viewBox="0 0 300 400" className="w-full h-full opacity-10">
              <path
                d="M150 20 C180 40 220 60 240 100 C260 140 250 200 240 240 C230 280 200 320 180 350 C160 370 140 380 130 360 C120 340 100 300 80 260 C60 220 50 180 60 140 C70 100 100 60 130 40 Z"
                fill="currentColor"
                className="text-primary"
              />
            </svg>
            {/* Pins */}
            {storeLocations.map((store) => {
              const x = ((store.lng - 76) / 5) * 100;
              const y = ((14 - store.lat) / 6) * 100;
              return (
                <button
                  key={store.name}
                  className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-transform hover:scale-125 ${getPinColor(store.achievement)}`}
                  style={{ left: `${Math.max(10, Math.min(90, x))}%`, top: `${Math.max(10, Math.min(90, y))}%` }}
                  onClick={() => setSelectedStore(store)}
                >
                  <MapPin className={`${getPinSize(store.sales)} drop-shadow-md`} fill="currentColor" />
                </button>
              );
            })}

            {/* Mini card */}
            {selectedStore && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute bottom-3 left-3 right-3 bg-card border border-border rounded-lg p-3 shadow-lg"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{selectedStore.name}</p>
                    <p className="text-xs text-muted-foreground">{selectedStore.city}</p>
                  </div>
                  <button onClick={() => setSelectedStore(null)} className="text-muted-foreground text-xs">✕</button>
                </div>
                <div className="flex gap-4 mt-2">
                  <div>
                    <p className="text-xs text-muted-foreground">MTD Sales</p>
                    <p className="text-sm font-bold text-foreground">₹{selectedStore.sales}L</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Achievement</p>
                    <p className={`text-sm font-bold ${selectedStore.achievement >= 90 ? "text-success" : selectedStore.achievement >= 70 ? "text-warning" : "text-danger"}`}>
                      {selectedStore.achievement}%
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* City Dimension Table */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">City Dimension — Sales (₹ in Cr)</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-border">
                <tr>
                  {["City", "2026", "2025", "2024", "2023", "2022"].map((h) => (
                    <th key={h} className="text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground py-2 px-2">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {cityData.map((row, i) => {
                  const growth = (((row.y2026 - row.y2025) / row.y2025) * 100).toFixed(0);
                  const isPositive = Number(growth) >= 0;
                  return (
                    <tr key={row.city} className={`border-b border-border/30 ${i % 2 === 1 ? "bg-muted/10" : ""}`}>
                      <td className="py-2.5 px-2 font-medium text-foreground">{row.city}</td>
                      <td className="py-2.5 px-2">
                        <div className="flex items-center gap-2">
                          <div className="w-12 h-2 rounded-full bg-muted overflow-hidden">
                            <div className="h-full rounded-full bg-accent" style={{ width: `${(row.y2026 / maxCity) * 100}%` }} />
                          </div>
                          <span className="font-semibold text-foreground text-xs">{row.y2026}</span>
                          <span className={`text-[10px] font-semibold ${isPositive ? "text-success" : "text-danger"}`}>
                            {isPositive ? "↑" : "↓"}{Math.abs(Number(growth))}%
                          </span>
                        </div>
                      </td>
                      <td className="py-2.5 px-2 text-xs text-muted-foreground">{row.y2025}</td>
                      <td className="py-2.5 px-2 text-xs text-muted-foreground">{row.y2024}</td>
                      <td className="py-2.5 px-2 text-xs text-muted-foreground">{row.y2023}</td>
                      <td className="py-2.5 px-2 text-xs text-muted-foreground">{row.y2022}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Section + Brand */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Section Dimension */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Section Dimension — Quarterly (₹ Cr)</h3>
          <table className="w-full text-sm">
            <thead className="border-b border-border">
              <tr>
                {["Section", "Q1", "Q2", "Q3", "Q4"].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground py-2 px-2">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sectionData.map((row, i) => (
                <tr key={row.name} className={`border-b border-border/30 ${i % 2 === 1 ? "bg-muted/10" : ""}`}>
                  <td className="py-2.5 px-2 font-medium text-foreground">{row.name}</td>
                  <td className="py-2.5 px-2 text-xs text-foreground">{row.q1}</td>
                  <td className="py-2.5 px-2 text-xs text-foreground">{row.q2}</td>
                  <td className="py-2.5 px-2 text-xs text-foreground">{row.q3}</td>
                  <td className="py-2.5 px-2 text-xs text-muted-foreground">{row.q4 || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Brand Dimension */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Brand Dimension — Sales (₹ Cr)</h3>
          <table className="w-full text-sm">
            <thead className="border-b border-border">
              <tr>
                {["Brand", "2026", "2025", "2024"].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground py-2 px-2">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {brandData.map((row, i) => {
                const growth = (((row.y2026 - row.y2025) / row.y2025) * 100).toFixed(0);
                const isPositive = Number(growth) >= 0;
                return (
                  <tr key={row.name} className={`border-b border-border/30 ${i % 2 === 1 ? "bg-muted/10" : ""}`}>
                    <td className="py-2.5 px-2 font-medium text-foreground">{row.name}</td>
                    <td className="py-2.5 px-2">
                      <div className="flex items-center gap-2">
                        <div className="w-12 h-2 rounded-full bg-muted overflow-hidden">
                          <div className="h-full rounded-full bg-primary" style={{ width: `${(row.y2026 / maxBrand) * 100}%` }} />
                        </div>
                        <span className="font-semibold text-foreground text-xs">{row.y2026}</span>
                        <span className={`text-[10px] font-semibold ${isPositive ? "text-success" : "text-danger"}`}>
                          {isPositive ? "↑" : "↓"}{Math.abs(Number(growth))}%
                        </span>
                      </div>
                    </td>
                    <td className="py-2.5 px-2 text-xs text-muted-foreground">{row.y2025}</td>
                    <td className="py-2.5 px-2 text-xs text-muted-foreground">{row.y2024}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PlaceAnalysisTab;
