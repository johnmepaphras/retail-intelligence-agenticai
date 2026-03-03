import { useState } from "react";
import LeftPanel from "@/components/dashboard/ai-interface/LeftPanel";
import ConversationArea from "@/components/dashboard/ai-interface/ConversationArea";

const PerceivaAI = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [suggestedQuery, setSuggestedQuery] = useState<string | null>(null);

  return (
    <div className="flex h-[calc(100vh-4rem)] w-full -m-4 sm:-m-6 md:-m-8 border-t border-border bg-background animate-fade-in-up">
      <div className="flex w-full h-full overflow-hidden flex-col md:flex-row">
        <LeftPanel 
          collapsed={collapsed} 
          onToggle={() => setCollapsed((p) => !p)} 
          onSelectSuggestedQuery={(q) => setSuggestedQuery(q)}
        />
        <ConversationArea 
          externalQuery={suggestedQuery} 
          onQueryHandled={() => setSuggestedQuery(null)} 
        />
      </div>
    </div>
  );
};

export default PerceivaAI;
