import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface SpeedometerGaugeProps {
  percentage: number;
  labelMain: string;
  labelSub1: string;
  labelSub2: string;
}

const SpeedometerGauge = ({ percentage, labelMain, labelSub1, labelSub2 }: SpeedometerGaugeProps) => {
  const [animatedPct, setAnimatedPct] = useState(0);

  useEffect(() => {
    // Animate gauge on load
    const timer = setTimeout(() => {
      setAnimatedPct(percentage);
    }, 100);
    return () => clearTimeout(timer);
  }, [percentage]);

  const radius = 120;
  const strokeWidth = 24;
  const circumference = radius * Math.PI;
  // Calculate dash offset for an arc that spans 180 degrees
  const offset = circumference - (animatedPct / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-card border border-border rounded-xl shadow-sm relative overflow-hidden">
      {/* Background Decorative Arc */}
      <div className="absolute top-[-50%] left-[-10%] w-[120%] h-[200%] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative w-[300px] h-[160px] flex items-end justify-center">
        <svg
          className="absolute top-0 left-0 w-full h-full transform -rotate-180"
          viewBox="0 0 300 150"
        >
          {/* Defs for gradients */}
          <defs>
            <linearGradient id="gaugeGradient" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0%" stopColor="#C0392B" /> {/* Red 0-70% */}
              <stop offset="70%" stopColor="#C0392B" />
              <stop offset="70.1%" stopColor="#E07B00" /> {/* Amber 70-90% */}
              <stop offset="90%" stopColor="#E07B00" />
              <stop offset="90.1%" stopColor="#1A7A4A" /> {/* Green 90%+ */}
              <stop offset="100%" stopColor="#1A7A4A" />
            </linearGradient>
            
            {/* The active fill uses the accent color (teal) */}
            <linearGradient id="activeGradient" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0%" stopColor="#0E7C7B" />
              <stop offset="100%" stopColor="#0a5c5c" />
            </linearGradient>
          </defs>

          {/* Background Track (colored zones) */}
          <path
            d="M 30 150 A 120 120 0 0 1 270 150"
            fill="none"
            stroke="url(#gaugeGradient)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            className="opacity-20"
          />

          {/* Active Progress Track */}
          <path
            d="M 30 150 A 120 120 0 0 1 270 150"
            fill="none"
            stroke="url(#activeGradient)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-1000 ease-out"
          />
        </svg>

        {/* Labels at ends */}
        <span className="absolute bottom-0 left-4 text-sm font-semibold text-muted-foreground bg-background/80 px-2 py-0.5 rounded shadow-sm backdrop-blur-sm">0%</span>
        <span className="absolute bottom-0 right-4 text-sm font-semibold text-muted-foreground bg-background/80 px-2 py-0.5 rounded shadow-sm backdrop-blur-sm">100%</span>

        {/* Center Content */}
        <div className="absolute bottom-4 flex flex-col items-center">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-5xl font-extrabold text-foreground tracking-tighter drop-shadow-sm mb-1"
          >
            {labelMain}
          </motion.div>
          <div className="text-sm font-medium text-foreground/80">{labelSub1}</div>
          <div className="text-sm font-semibold text-warning mt-1 bg-warning/10 px-3 py-1 rounded-full border border-warning/20 shadow-sm">{labelSub2}</div>
        </div>
      </div>
    </div>
  );
};

export default SpeedometerGauge;
