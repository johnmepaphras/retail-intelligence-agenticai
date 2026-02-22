import { ChevronRight } from "lucide-react";

interface NodeProps {
  label: string;
  isActive?: boolean;
  onClick?: () => void;
  isLast?: boolean;
}

const HierarchyNode = ({ label, isActive, onClick, isLast }: NodeProps) => {
  return (
    <div className="flex items-center">
      <div 
        onClick={onClick}
        className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors cursor-pointer border ${
          isActive 
            ? "bg-accent/10 text-accent border-accent/20" 
            : "bg-card text-muted-foreground border-transparent hover:bg-muted"
        }`}
      >
        {label}
      </div>
      {!isLast && <ChevronRight className="w-4 h-4 text-muted-foreground mx-2" />}
    </div>
  );
};

const HierarchyVisualiser = () => {
  return (
    <div className="w-full bg-card border border-border rounded-xl p-4 mb-6">
      <div className="flex items-center gap-1 text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wider text-xs">
        Target Scope Hierarchy
      </div>
      <div className="flex items-center overflow-x-auto pb-2 scrollbar-thin">
        <HierarchyNode label="HQ" />
        <HierarchyNode label="RSM: Arul" />
        <HierarchyNode label="ASM: Yuvaraj, Sivaraj, Rejasekar..." isActive />
        <HierarchyNode label="Stores" isLast />
      </div>
    </div>
  );
};

export default HierarchyVisualiser;
