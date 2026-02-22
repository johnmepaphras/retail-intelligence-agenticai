import { useState } from "react";
import { MapPin, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const cityClusters = [
  { id: "chennai", name: "Chennai", x: 75, y: 30, sales: "₹15.2 Cr", ach: 41, stores: 12 },
  { id: "coimbatore", name: "Coimbatore", x: 45, y: 65, sales: "₹18.4 Cr", ach: 94, stores: 8 },
  { id: "madurai", name: "Madurai", x: 55, y: 80, sales: "₹8.2 Cr", ach: 68, stores: 5 },
  { id: "salem", name: "Salem", x: 60, y: 55, sales: "₹6.8 Cr", ach: 88, stores: 4 },
  { id: "erode", name: "Erode", x: 50, y: 60, sales: "₹4.5 Cr", ach: 53, stores: 3 },
  { id: "hosur", name: "Hosur", x: 55, y: 45, sales: "₹3.1 Cr", ach: 61, stores: 2 },
];

const getColor = (ach: number) => {
  if (ach >= 90) return "bg-success shadow-success/50 text-success-foreground";
  if (ach >= 70) return "bg-warning shadow-warning/50 text-warning-foreground";
  return "bg-danger shadow-danger/50 text-danger-foreground";
};

const getSize = (sales: string) => {
  const val = parseFloat(sales.replace(/[^0-9.]/g, ''));
  if (val > 15) return "w-8 h-8";
  if (val > 10) return "w-6 h-6";
  return "w-4 h-4";
};

const NationalMap = () => {
  const [selectedCity, setSelectedCity] = useState<typeof cityClusters[0] | null>(null);

  return (
    <div className="relative w-full h-[300px] bg-muted/20 border border-border rounded-xl overflow-hidden flex shadow-sm">
      {/* Map Area */}
      <div className="flex-1 relative flex items-center justify-center bg-card">
        {/* Abstract Map Representation (Tamil Nadu shape placeholder) */}
        <div className="absolute inset-0 opacity-10 flex items-center justify-center pointer-events-none">
           <svg viewBox="0 0 100 100" className="w-[80%] h-[80%]">
             <path d="M40,20 Q60,20 80,40 T70,80 Q50,90 30,70 T40,20" fill="currentColor" />
           </svg>
        </div>

        {/* Pins */}
        {cityClusters.map(city => (
          <div
            key={city.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
            style={{ left: `${city.x}%`, top: `${city.y}%` }}
            onClick={() => setSelectedCity(city)}
          >
            <div className={`rounded-full flex items-center justify-center shadow-lg ${getColor(city.ach)} ${getSize(city.sales)} transition-transform group-hover:scale-125`}>
              <MapPin className="w-1/2 h-1/2 opacity-80" />
            </div>
            
            {/* Tooltip */}
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-card border border-border px-2 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 text-xs font-semibold pointer-events-none">
              {city.name} <span className="text-muted-foreground ml-1">{city.ach}%</span>
            </div>
          </div>
        ))}
        
        {/* Map Legend */}
        <div className="absolute bottom-4 left-4 flex gap-4 text-[10px] font-medium text-muted-foreground bg-card/80 p-2 rounded-lg border border-border backdrop-blur-sm">
          <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-success"></span> &gt;90%</div>
          <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-warning"></span> 70-90%</div>
          <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-danger"></span> &lt;70%</div>
        </div>
      </div>

      {/* Sliding Detail Panel */}
      <AnimatePresence>
        {selectedCity && (
          <motion.div
            initial={{ x: "100%", opacity: 0.5 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0.5 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="absolute top-0 right-0 h-full w-[300px] bg-card border-l border-border shadow-2xl p-5 z-20 flex flex-col"
          >
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-border">
              <div>
                <h3 className="font-bold text-lg text-foreground">{selectedCity.name}</h3>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">{selectedCity.stores} Active Stores</p>
              </div>
              <button 
                onClick={() => setSelectedCity(null)}
                className="p-1.5 hover:bg-muted rounded-full transition-colors text-muted-foreground hover:text-foreground"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <div className="space-y-4 flex-1">
              <div>
                <p className="text-xs text-muted-foreground mb-1">MTD Sales</p>
                <p className="text-xl font-bold text-foreground">{selectedCity.sales}</p>
              </div>
              
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Achievement</span>
                  <span className={`font-bold ${selectedCity.ach >= 90 ? 'text-success' : selectedCity.ach >= 70 ? 'text-warning' : 'text-danger'}`}>
                    {selectedCity.ach}%
                  </span>
                </div>
                <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${selectedCity.ach >= 90 ? 'bg-success' : selectedCity.ach >= 70 ? 'bg-warning' : 'bg-danger'}`} 
                    style={{ width: `${Math.min(selectedCity.ach, 100)}%` }}
                  />
                </div>
              </div>
              
              <button className="w-full mt-auto py-2 text-xs font-semibold text-accent hover:bg-accent/10 border border-accent/20 rounded-md transition-colors">
                View City Dashboard →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NationalMap;
