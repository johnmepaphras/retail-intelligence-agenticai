import { motion } from "framer-motion";

const items = [
  "National MTD: ₹22.9 Cr",
  "YTD: ₹7.06 Cr",
  "Active Stores: 83",
  "Brands: 138",
  "Data as of 8:45 AM"
];

const LiveTicker = () => {
  return (
    <div className="w-full bg-accent/5 border-y border-accent/20 overflow-hidden py-1.5 flex items-center shadow-sm">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center text-xs font-semibold text-accent/80 mx-4">
            {item}
            <span className="ml-8 text-accent/40">|</span>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default LiveTicker;
