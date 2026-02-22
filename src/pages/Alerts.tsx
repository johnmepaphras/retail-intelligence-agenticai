import { useState } from "react";
import { Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import AlertsFilterBar from "@/components/dashboard/alerts/AlertsFilterBar";
import AlertFeed from "@/components/dashboard/alerts/AlertFeed";
import AlertStatsSidebar from "@/components/dashboard/alerts/AlertStatsSidebar";
import AlertConfiguration from "@/components/dashboard/alerts/AlertConfiguration";

const Alerts = () => {
  const [showConfig, setShowConfig] = useState(false);

  return (
    <div className="space-y-6 animate-fade-in-up pb-10">
      {/* Breadcrumb & Title */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
            <span>Perceiva</span>
            <span>/</span>
            <span className="text-foreground font-medium">Alerts & Notifications</span>
          </div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">Alerts & Notifications</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Proactive intelligence — alerts delivered to you before problems escalate
          </p>
        </div>
        
        <Button 
          variant={showConfig ? "default" : "outline"} 
          className={showConfig ? "bg-accent text-accent-foreground hover:bg-accent/90 gap-2" : "gap-2"}
          onClick={() => setShowConfig(!showConfig)}
        >
          <Settings className="w-4 h-4" />
          {showConfig ? "Back to Alerts" : "Configure Alert Rules"}
        </Button>
      </div>

      {showConfig ? (
        <AlertConfiguration />
      ) : (
        <>
          {/* Filter Bar */}
          <AlertsFilterBar />

          {/* Main Layout (Left 65% / Right 35%) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <AlertFeed />
            </div>
            <div className="lg:col-span-1">
              <AlertStatsSidebar />
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Alerts;
