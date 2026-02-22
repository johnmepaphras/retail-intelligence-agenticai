import LeftPanel from "@/components/dashboard/ai-interface/LeftPanel";
import ConversationArea from "@/components/dashboard/ai-interface/ConversationArea";

const PerceivaAI = () => {
  return (
    <div className="flex h-[calc(100vh-4rem)] w-full -m-4 sm:-m-6 md:-m-8 border-t border-border bg-background animate-fade-in-up">
      {/* 
        Negative margins offset the default padding of MainLayout 
        to allow this specific page to go full-bleed for the chat interface.
      */}
      <div className="flex w-full h-full overflow-hidden flex-col md:flex-row">
        <LeftPanel />
        <ConversationArea />
      </div>
    </div>
  );
};

export default PerceivaAI;
