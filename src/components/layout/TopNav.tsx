import { useState } from "react";
import { useTheme } from "@/contexts/ThemeContext";
import { Search, Sun, Moon, Bell, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

interface TopNavProps {
  onToggleSidebar: () => void;
}

const TopNav = ({ onToggleSidebar }: TopNavProps) => {
  const { theme, toggleTheme } = useTheme();
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-border bg-card flex items-center px-4 gap-4">
      {/* Left: Logo + Wordmark */}
      <div className="flex items-center gap-3 min-w-[200px]">
        <button onClick={onToggleSidebar} className="lg:hidden p-2 rounded-md hover:bg-muted">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg perceiva-gradient flex items-center justify-center">
            <span className="text-sm font-bold text-white">P</span>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-base font-bold text-foreground leading-none tracking-tight">Perceiva</h1>
            <p className="text-[10px] text-muted-foreground leading-none mt-0.5">Retail Intelligence</p>
          </div>
        </div>
      </div>

      {/* Center: Search */}
      <div className="flex-1 max-w-xl mx-auto hidden md:block">
        <motion.div
          className={`relative flex items-center rounded-lg border transition-colors ${
            searchFocused ? "border-accent bg-card shadow-sm" : "border-border bg-muted/50"
          }`}
          animate={{ scale: searchFocused ? 1.01 : 1 }}
          transition={{ duration: 0.15 }}
        >
          <Search className="absolute left-3 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Ask Perceiva anything..."
            className="w-full bg-transparent py-2 pl-10 pr-4 text-sm outline-none placeholder:text-muted-foreground"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
          <kbd className="absolute right-3 hidden lg:inline-flex h-5 items-center rounded border border-border bg-muted px-1.5 text-[10px] font-medium text-muted-foreground">
            ⌘K
          </kbd>
        </motion.div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2 min-w-[160px] justify-end">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg hover:bg-muted transition-colors"
          aria-label="Toggle theme"
        >
          {theme === "light" ? (
            <Moon className="h-4 w-4 text-muted-foreground" />
          ) : (
            <Sun className="h-4 w-4 text-muted-foreground" />
          )}
        </button>

        {/* Notifications */}
        <button className="relative p-2 rounded-lg hover:bg-muted transition-colors">
          <Bell className="h-4 w-4 text-muted-foreground" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-danger animate-pulse-glow" />
        </button>

        {/* User Avatar */}
        <button className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-muted transition-colors">
          <div className="w-7 h-7 rounded-full perceiva-gradient flex items-center justify-center">
            <span className="text-xs font-semibold text-white">SM</span>
          </div>
          <div className="hidden lg:block text-left">
            <p className="text-xs font-medium text-foreground leading-none">Store Manager</p>
            <p className="text-[10px] text-muted-foreground leading-none mt-0.5">Supreme Mobiles</p>
          </div>
          <ChevronDown className="h-3 w-3 text-muted-foreground hidden lg:block" />
        </button>
      </div>
    </header>
  );
};

export default TopNav;