import { Trophy, Flag } from "lucide-react";

const Leaderboard = () => {
  return (
    <div className="bg-card border border-border rounded-xl p-5 shadow-sm h-full">
      <h3 className="font-bold text-lg text-foreground mb-4">Store Rankings — February 2026</h3>
      
      {/* Top Performers */}
      <div className="mb-6">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-success mb-3">Top Performers</h4>
        <div className="space-y-3">
          {[
            { store: "Coimbatore Saibaba Colony", score: "94%", medal: "🥇" },
            { store: "Tirupur Harvey Road", score: "91%", medal: "🥈" },
            { store: "Salem I", score: "88%", medal: "🥉" },
          ].map((item, i) => (
            <div key={i} className="flex justify-between items-center bg-muted/20 p-2.5 rounded-lg border border-muted">
              <div className="flex items-center gap-3">
                <span className="text-lg">{item.medal}</span>
                <span className="font-medium text-sm text-foreground">{item.store}</span>
              </div>
              <span className="font-bold text-success text-sm">{item.score}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Needs Attention */}
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-danger mb-3 flex items-center gap-1.5">
          <Flag className="w-3.5 h-3.5" />
          Needs Attention
        </h4>
        <div className="space-y-3">
          {[
            { store: "Chennai", score: "41%" },
            { store: "Erode", score: "53%" },
            { store: "Hosur", score: "61%" },
          ].map((item, i) => (
            <div key={i} className="flex justify-between items-center bg-danger/5 p-2.5 rounded-lg border border-danger/20">
              <div className="flex items-center gap-3">
                <Flag className="w-4 h-4 text-danger opacity-70" />
                <span className="font-medium text-sm text-foreground">{item.store}</span>
              </div>
              <span className="font-bold text-danger text-sm">{item.score}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
