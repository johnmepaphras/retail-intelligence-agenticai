import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import {
  Store,
  Users,
  Map,
  LayoutGrid,
  Building2,
} from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Store: <Store className="h-12 w-12" />,
  Users: <Users className="h-12 w-12" />,
  Map: <Map className="h-12 w-12" />,
  LayoutGrid: <LayoutGrid className="h-12 w-12" />,
  Building2: <Building2 className="h-12 w-12" />,
};

const RoleConfirmation = () => {
  const { showRoleConfirmation, currentPersona, dismissRoleConfirmation } = useAuth();

  if (!currentPersona) return null;

  return (
    <AnimatePresence>
      {showRoleConfirmation && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[100] flex items-center justify-center"
          style={{ background: "hsl(214, 59%, 12%)" }}
          onClick={dismissRoleConfirmation}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-center px-8"
          >
            {/* Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-24 h-24 rounded-3xl perceiva-gradient flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-accent/30 text-white"
            >
              {iconMap[currentPersona.icon]}
            </motion.div>

            {/* Greeting */}
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-3xl font-bold text-white mb-3"
            >
              {currentPersona.greeting}
            </motion.h1>

            {/* Role Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-4"
            >
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse-glow" />
              <span className="text-sm font-medium text-white/90">{currentPersona.roleLabel}</span>
            </motion.div>

            {/* Scope */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-sm text-white/50"
            >
              {currentPersona.scopeDetail}
            </motion.p>

            {/* Loading bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-8 mx-auto w-48 h-1 rounded-full bg-white/10 overflow-hidden"
            >
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.8, ease: "easeInOut", delay: 0.5 }}
                className="h-full rounded-full bg-accent"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default RoleConfirmation;