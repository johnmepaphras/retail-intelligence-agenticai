import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CalendarIcon, Edit, Pause, Eye, Play, Plus, X } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const scheduledReports = [
  {
    id: 1,
    title: "Daily Sales Summary",
    status: "Active",
    delivers: "Every day at 8:00 AM",
    format: "WhatsApp + PDF",
    recipients: "ASM (Yuvaraj) + RSM (Arul)",
    scope: "All stores in cluster",
    lastSent: "Yesterday 8:00 AM ✓",
  },
  {
    id: 2,
    title: "Weekly Performance Brief",
    status: "Active",
    delivers: "Every Monday 8:00 AM",
    format: "Email PDF",
    recipients: "5 recipients",
    scope: "Regional",
    lastSent: "N/A",
  },
  {
    id: 3,
    title: "Brand Partner — Samsung Report",
    status: "Paused",
    delivers: "1st of every month",
    format: "PDF (branded)",
    recipients: "Samsung India contact",
    scope: "National",
    lastSent: "N/A",
  },
];

const ReportCard = ({ report }: { report: typeof scheduledReports[0] }) => {
  const isActive = report.status === "Active";
  const isPaused = report.status === "Paused";
  
  return (
    <Card className={`shadow-sm transition-all ${isActive ? 'border-accent/30 bg-accent/5' : isPaused ? 'border-border/50 bg-muted/20' : 'border-border bg-card'}`}>
      <CardHeader className="pb-3 flex flex-row items-start justify-between">
        <div className="flex items-center gap-3">
            <CalendarIcon className={`w-5 h-5 ${isActive ? 'text-accent' : 'text-muted-foreground'}`} />
            <div>
                <CardTitle className="text-base font-bold">{report.title}</CardTitle>
                <CardDescription className="text-xs mt-0.5">{report.delivers}</CardDescription>
            </div>
        </div>
        <span className={`text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wider ${
            isActive ? 'bg-success/20 text-success' : 
            isPaused ? 'bg-muted text-muted-foreground' : ''
        }`}>
            {report.status}
        </span>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <div className="flex justify-between text-muted-foreground">
            <span>Format:</span>
            <span className="text-foreground font-medium">{report.format}</span>
        </div>
        <div className="flex justify-between text-muted-foreground">
            <span>Recipients:</span>
            <span className="text-foreground font-medium text-right">{report.recipients}</span>
        </div>
        <div className="flex justify-between text-muted-foreground">
            <span>Scope:</span>
            <span className="text-foreground font-medium">{report.scope}</span>
        </div>
        {!isPaused && (
            <div className="flex justify-between text-xs pt-2 border-t border-border/50">
                <span>Last sent:</span>
                <span className={`font-medium ${report.lastSent.includes('✓') ? 'text-success' : 'text-muted-foreground'}`}>{report.lastSent}</span>
            </div>
        )}

        {/* Actions */}
        <div className="flex gap-2 pt-3 border-t border-border/50 mt-3">
            <Button variant="outline" size="sm" className="text-xs h-8 gap-1 border-border/50 hover:bg-muted/50">
                <Edit className="w-3.5 h-3.5" /> Edit
            </Button>
            {isPaused ? (
                <Button variant="default" size="sm" className="bg-success text-success-foreground hover:bg-success/90 text-xs h-8 gap-1">
                    <Play className="w-3.5 h-3.5" /> Resume
                </Button>
            ) : (
                <Button variant="outline" size="sm" className="text-warning border-warning/30 text-warning hover:bg-warning/10 h-8 gap-1">
                    <Pause className="w-3.5 h-3.5" /> Pause
                </Button>
            )}
            <Button variant="outline" size="sm" className="text-xs h-8 gap-1 border-border/50 hover:bg-muted/50">
                <Eye className="w-3.5 h-3.5" /> Preview
            </Button>
        </div>
      </CardContent>
    </Card>
  );
};


const ScheduledReportsTab = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    const handleCreateClick = () => {
        setIsModalOpen(true);
    };

    const CreateScheduleModal = () => (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-card rounded-xl border border-border shadow-2xl max-w-5xl w-full p-8 space-y-6">
                <div className="flex justify-between items-center border-b pb-3 mb-4">
                    <h3 className="text-xl font-bold text-foreground">Create New Schedule</h3>
                    <Button variant="ghost" size="icon" onClick={() => setIsModalOpen(false)}><X className="w-5 h-5" /></Button>
                </div>

                {/* Step 1 */}
                <div className="space-y-3 border-b pb-4">
                    <h4 className="text-sm font-semibold text-muted-foreground uppercase">Step 1: Select Report Template</h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {["Daily Sales Summary", "Weekly Performance Brief", "Monthly Target Review", "Brand Performance", "Stock Health Report", "Custom"].map(template => (
                            <Button key={template} variant="outline" className="justify-start">{template}</Button>
                        ))}
                    </div>
                </div>

                {/* Step 2 */}
                <div className="space-y-3 border-b pb-4">
                    <h4 className="text-sm font-semibold text-muted-foreground uppercase">Step 2: Configure Details</h4>
                    <div className="grid grid-cols-2 gap-4">
                         {/* Placeholder for inputs/selectors */}
                         <div className="space-y-1"><label className="text-xs block text-muted-foreground">Report Name</label><input type="text" placeholder="e.g., Regional Sales Forecast" className="h-9 w-full rounded-md border border-input px-3 text-sm" /></div>
                         <div className="space-y-1"><label className="text-xs block text-muted-foreground">Period</label><select className="h-9 w-full rounded-md border border-input px-3 text-sm"><option>Current Month</option></select></div>
                         <div className="space-y-1 col-span-2"><label className="text-xs block text-muted-foreground">Metrics to include (Checkboxes)</label><div className="flex gap-4 mt-1"><span className="text-sm text-muted-foreground/50">Sales | Stock | YoY Growth | Store Rankings ...</span></div></div>
                    </div>
                </div>

                {/* Step 3 */}
                <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-muted-foreground uppercase">Step 3: Schedule & Recipients</h4>
                    <div className="grid grid-cols-4 gap-4">
                        <div className="space-y-1"><label className="text-xs block text-muted-foreground">Frequency</label><select className="h-9 w-full rounded-md border border-input px-3 text-sm"><option>Daily</option><option>Weekly</option><option>Monthly</option></select></div>
                        <div className="space-y-1"><label className="text-xs block text-muted-foreground">Day/Time</label><input type="time" defaultValue="08:00" className="h-9 w-full rounded-md border border-input px-3 text-sm" /></div>
                        <div className="space-y-1"><label className="text-xs block text-muted-foreground">Format</label><select className="h-9 w-full rounded-md border border-input px-3 text-sm"><option>WhatsApp + PDF</option></select></div>
                        <div className="space-y-1"><label className="text-xs block text-muted-foreground">Recipients</label><Button variant="outline" size="sm" className="h-9 text-xs w-full">Add Email or WhatsApp</Button></div>
                    </div>
                </div>
                
                <div className="flex justify-end pt-4 border-t">
                    <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                        Save Schedule
                    </Button>
                </div>
            </div>
        </div>
    );


  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex justify-end">
        <Button 
          size="sm" 
          className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2 shadow-sm"
          onClick={handleCreateClick}
        >
          <Plus className="w-4 h-4" />
          Create New Schedule
        </Button>
      </div>

      <div className="space-y-4">
        {scheduledReports.map((report) => (
          <ReportCard key={report.id} report={report} />
        ))}
      </div>
      
      {isModalOpen && <CreateScheduleModal />}
    </div>
  );
};

export default ScheduledReportsTab;
