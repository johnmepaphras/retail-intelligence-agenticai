import { useState } from "react";
import { Sparkles, MessageSquare, Clock, ChevronDown, ChevronRight, Settings, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const suggestedQuestions = [
  "List the top 3 stores with maximum profit drop for the fiscal year 2024-2025",
  "List of top 3 mobile phone brands in the top 3 stores with maximum profit this fiscal year 2024-2025",
  "Which stores are below 70% target this month?",
  "Show me ageing stock over 60 days in Coimbatore",
  "Why did Samsung sales drop last week?",
  "Which models should I transfer from Tirupur?",
  "Project my month-end achievement at current pace",
];

const history = [
  {
    group: "Today",
    items: [
      "What's my projected achievement by end of month?",
      "Which models should I transfer out from my store? We have a lot of ageing stock.",
    ],
  },
  {
    group: "Yesterday",
    items: [
      "Show me top 5 models in accessories",
      "Why is Salem underperforming?",
    ],
  },
  {
    group: "Last week",
    items: [
      "Summary of last weekend's sales",
    ],
  },
];

interface LeftPanelProps {
  collapsed: boolean;
  onToggle: () => void;
  onSelectSuggestedQuery: (q: string) => void;
}

const LeftPanel = ({ collapsed, onToggle, onSelectSuggestedQuery }: LeftPanelProps) => {
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <motion.div
      className="h-full border-r border-border bg-card flex flex-col shrink-0 overflow-hidden"
      animate={{ width: collapsed ? 48 : "35%" }}
      transition={{ duration: 0.2, ease: "easeInOut" }}
      style={{ minWidth: collapsed ? 48 : undefined }}
    >
      {/* Collapse / Expand toggle */}
      <div className="flex items-center justify-between p-3 border-b border-border">
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2"
            >
              <Sparkles className="w-5 h-5 text-accent" />
              <h2 className="text-lg font-bold text-foreground tracking-tight whitespace-nowrap">Perceiva AI</h2>
            </motion.div>
          )}
        </AnimatePresence>
        <button
          onClick={onToggle}
          className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors shrink-0"
          title={collapsed ? "Expand panel" : "Collapse panel"}
        >
          {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
        </button>
      </div>

      {/* Content – hidden when collapsed */}
      <AnimatePresence>
        {!collapsed && (
          <motion.div
            className="flex flex-col flex-1 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            {/* Subtitle */}
            <div className="px-6 pt-2 pb-4">
              <p className="text-sm text-muted-foreground">Ask anything about your business</p>
            </div>

            <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-8 scrollbar-thin">
              {/* Suggested Questions */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5" /> Try asking:
                </h3>
                <div className="flex flex-wrap gap-2">
                  {suggestedQuestions.map((q, i) => (
                    <button
                      key={i}
                      onClick={() => onSelectSuggestedQuery(q)}
                      className="text-xs font-medium text-foreground bg-muted/50 hover:bg-accent/10 hover:text-accent border border-border/50 hover:border-accent/20 px-3 py-2 rounded-full transition-colors text-left"
                    >
                      "{q}"
                    </button>
                  ))}
                </div>
              </div>

              {/* Conversation History */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" /> Conversation History
                </h3>
                <div className="space-y-4">
                  {history.map((group, i) => (
                    <div key={i}>
                      <h4 className="text-xs font-medium text-muted-foreground mb-2">{group.group}</h4>
                      <div className="space-y-1">
                        {group.items.map((item, j) => (
                          <button
                            key={j}
                            className="w-full text-left text-sm text-foreground/80 hover:text-accent hover:bg-accent/5 px-2 py-1.5 rounded truncate transition-colors"
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* AI Settings */}
            <div className="border-t border-border">
              <button
                className="w-full flex items-center justify-between p-4 bg-muted/20 hover:bg-muted/30 transition-colors"
                onClick={() => setSettingsOpen(!settingsOpen)}
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <Settings className="w-4 h-4 text-muted-foreground" />
                  AI Settings
                </div>
                {settingsOpen ? <ChevronDown className="w-4 h-4 text-muted-foreground" /> : <ChevronRight className="w-4 h-4 text-muted-foreground" />}
              </button>

              {settingsOpen && (
                <div className="p-4 bg-card border-t border-border space-y-3">
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Data scope</label>
                    <select className="h-8 text-sm rounded-md border border-input bg-background px-2 w-full text-foreground outline-none focus:ring-1 focus:ring-accent transition-shadow">
                      <option>My Store</option>
                      <option>My Cluster</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Response style</label>
                    <select className="h-8 text-sm rounded-md border border-input bg-background px-2 w-full text-foreground outline-none focus:ring-1 focus:ring-accent transition-shadow">
                      <option>Detailed</option>
                      <option>Concise</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Language</label>
                    <select className="h-8 text-sm rounded-md border border-input bg-background px-2 w-full text-foreground outline-none focus:ring-1 focus:ring-accent transition-shadow">
                      <option>English</option>
                      <option>Tamil</option>
                      <option>Hindi</option>
                    </select>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default LeftPanel;
