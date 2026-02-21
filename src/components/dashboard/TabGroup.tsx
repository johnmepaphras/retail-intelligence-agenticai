import { useState } from "react";
import { motion } from "framer-motion";

interface Tab {
  id: string;
  label: string;
  count?: number;
}

interface TabGroupProps {
  tabs: Tab[];
  defaultTab?: string;
  onChange?: (tabId: string) => void;
}

const TabGroup = ({ tabs, defaultTab, onChange }: TabGroupProps) => {
  const [active, setActive] = useState(defaultTab || tabs[0]?.id);

  const handleClick = (id: string) => {
    setActive(id);
    onChange?.(id);
  };

  return (
    <div className="flex items-center gap-1 border-b border-border">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => handleClick(tab.id)}
          className={`relative px-4 py-2.5 text-sm font-medium transition-colors ${
            active === tab.id ? "text-accent" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <span className="flex items-center gap-1.5">
            {tab.label}
            {tab.count !== undefined && (
              <span className={`inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-semibold ${
                active === tab.id ? "bg-accent/10 text-accent" : "bg-muted text-muted-foreground"
              }`}>
                {tab.count}
              </span>
            )}
          </span>
          {active === tab.id && (
            <motion.div
              layoutId="tab-underline"
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent"
              transition={{ duration: 0.2 }}
            />
          )}
        </button>
      ))}
    </div>
  );
};

export default TabGroup;