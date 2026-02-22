import { useState } from "react";
import { Sparkles, Check, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export type TransferStatus = "Pending" | "Approved" | "ERP Submitted" | "Completed";

interface Props {
  id: string;
  modelName: string;
  brand: string;
  fromCode: string;
  fromName: string;
  toCode: string;
  toName: string;
  optQty: number;
  demandDays: number;
  excessSource: number;
  demandDest: number;
  reasoning: string;
  initialStatus?: TransferStatus;
  selected?: boolean;
  onToggleSelect?: (id: string) => void;
}

const TransferRecommendationCard = ({
  id,
  modelName,
  brand,
  fromCode,
  fromName,
  toCode,
  toName,
  optQty,
  demandDays,
  excessSource,
  demandDest,
  reasoning,
  initialStatus = "Pending",
  selected = false,
  onToggleSelect,
}: Props) => {
  const [status, setStatus] = useState<TransferStatus>(initialStatus);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleApprove = () => {
    setIsModalOpen(true);
  };

  const handleConfirmApprove = () => {
    setIsSubmitting(true);
    // Simulate API call and ERP submission flow
    setTimeout(() => {
      setStatus("ERP Submitted");
      setIsSubmitting(false);
      setIsModalOpen(false);
      
      // Simulate completion after submission
      setTimeout(() => {
        setStatus("Completed");
      }, 2000);
    }, 1500);
  };

  const handleDecline = () => {
    setStatus("Pending"); // or handle a declined state if needed
  };

  return (
    <>
      <div className={`rounded-xl border bg-card p-5 transition-all ${selected ? 'border-accent shadow-sm' : 'border-border'}`}>
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            {onToggleSelect && (
              <input
                type="checkbox"
                checked={selected}
                onChange={() => onToggleSelect(id)}
                className="w-4 h-4 rounded border-gray-300 text-accent focus:ring-accent"
              />
            )}
            <div>
              <h3 className="font-bold text-foreground text-lg flex items-center gap-2">
                {modelName}
                <span className="text-xs font-normal px-2 py-0.5 rounded-full bg-muted text-muted-foreground uppercase tracking-wider">
                  {brand}
                </span>
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium border border-accent/20">
            <Sparkles className="w-3.5 h-3.5" />
            AI Recommended
          </div>
        </div>

        {/* Path */}
        <div className="flex items-center gap-4 bg-muted/30 rounded-lg p-3 mb-4 border border-border/50">
          <div className="flex-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">From</p>
            <p className="font-medium text-foreground text-sm">[{fromCode}] {fromName}</p>
          </div>
          <div className="text-muted-foreground">
            <ArrowRight className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">To</p>
            <p className="font-medium text-foreground text-sm">[{toCode}] {toName}</p>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-4 gap-4 mb-4">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Optimization Qty</p>
            <p className="font-semibold text-accent text-lg">{optQty}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Demand Days</p>
            <p className="font-semibold text-foreground text-lg">{demandDays}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Excess at Source</p>
            <p className="font-semibold text-danger text-lg">{excessSource}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Demand at Dest</p>
            <p className="font-semibold text-success text-lg">{demandDest}</p>
          </div>
        </div>

        {/* AI Reasoning */}
        <div className="bg-accent/5 rounded-lg p-3 mb-5 border border-accent/10 text-sm text-foreground/80 leading-relaxed italic">
          "{reasoning}"
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Status:</span>
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
              status === 'Pending' ? 'bg-warning/10 text-warning' :
              status === 'ERP Submitted' ? 'bg-accent/10 text-accent' :
              status === 'Completed' ? 'bg-success/10 text-success' :
              'bg-muted text-muted-foreground'
            }`}>
              {status}
            </span>
          </div>
          
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleDecline}
              disabled={status !== "Pending"}
              className="border-danger/20 text-danger hover:bg-danger/10 hover:text-danger"
            >
              <X className="w-4 h-4 mr-1" />
              Decline
            </Button>
            <Button
              size="sm"
              onClick={handleApprove}
              disabled={status !== "Pending"}
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <Check className="w-4 h-4 mr-1" />
              Approve & Raise ERP Request
            </Button>
          </div>
        </div>
      </div>

      {/* Approval Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Confirm ERP Transfer Request</DialogTitle>
            <DialogDescription className="pt-3 pb-2 text-foreground/80 text-base">
              This will raise a stock transfer request in your ERP system.
              <br /><br />
              <strong>Transfer:</strong> {optQty} units of {modelName} from {fromName} to {toName}.
              <br /><br />
              Confirm?
            </DialogDescription>
          </DialogHeader>
          
          {isSubmitting ? (
            <div className="py-6 flex flex-col items-center justify-center space-y-3">
              <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin" />
              <p className="text-sm font-medium text-muted-foreground animate-pulse">Submitting to ERP...</p>
            </div>
          ) : (
            <DialogFooter className="gap-2 sm:gap-0 mt-4">
              <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleConfirmApprove} className="bg-accent text-accent-foreground hover:bg-accent/90">
                Confirm
              </Button>
            </DialogFooter>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default TransferRecommendationCard;
