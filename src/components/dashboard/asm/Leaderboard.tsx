import { motion } from "framer-motion";
import { Trophy, Medal, Flag } from "lucide-react";

interface LeaderEntry {
  rank: number;
  name: string;
  achievement: number;
  isBottom?: boolean;
}

const topStores: LeaderEntry[] = [
  { rank: 1, name: "Karur Hub", achievement: 99 },
  { rank: 2, name: "Tirupur Main", achievement: 97 },
  { rank: 3, name: "RS Puram", achievement: 96 },
];

const bottomStores: LeaderEntry[] = [
  { rank: 9, name: "Salem Town", achievement: 64, isBottom: true },
  { rank: 10, name: "Singanallur", achievement: 60, isBottom: true },
  { rank: 11, name: "Pollachi", achievement: 60, isBottom: true },
];

const medalColors = ["text-yellow-500", "text-gray-400", "text-amber-700"];

interface Props {
  title?: string;
  topEntries?: LeaderEntry[];
  bottomEntries?: LeaderEntry[];
  entityLabel?: string;
}

const Leaderboard = ({
  title = "Store Rankings — This Month",
  topEntries = topStores,
  bottomEntries = bottomStores,
  entityLabel = "store",
}: Props) => (
  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl border border-border bg-card p-5">
    <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
      <Trophy className="h-4 w-4 text-accent" />
      {title}
    </h3>

    {/* Top */}
    <div className="space-y-2 mb-4">
      {topEntries.map((s, i) => (
        <div key={s.rank} className="flex items-center gap-3 rounded-lg bg-success/5 px-3 py-2.5">
          <Medal className={`h-5 w-5 ${medalColors[i] || "text-muted-foreground"}`} />
          <span className="text-sm font-medium text-foreground flex-1">{s.name}</span>
          <span className="text-sm font-bold text-success">{s.achievement}%</span>
        </div>
      ))}
    </div>

    <div className="border-t border-border my-3" />

    {/* Bottom */}
    <div className="space-y-2">
      {bottomEntries.map((s) => (
        <div key={s.rank} className="flex items-center gap-3 rounded-lg bg-danger/5 px-3 py-2.5">
          <Flag className="h-4 w-4 text-danger" />
          <span className="text-sm font-medium text-foreground flex-1">{s.name}</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-danger/10 text-danger font-medium mr-2">Needs Attention</span>
          <span className="text-sm font-bold text-danger">{s.achievement}%</span>
        </div>
      ))}
    </div>
  </motion.div>
);

export default Leaderboard;
