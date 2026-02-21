import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import DemoPersonaPicker from "@/components/auth/DemoPersonaPicker";

const Login = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showDemo, setShowDemo] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo: just login as store manager for regular sign-in
    login("store_manager");
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Brand Panel — 40% */}
      <div className="hidden lg:flex w-[40%] relative overflow-hidden items-center justify-center"
        style={{ background: "hsl(214, 59%, 16%)" }}
      >
        {/* Animated grid pattern */}
        <div className="absolute inset-0 opacity-[0.08]">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="hsl(179, 79%, 40%)" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Floating animated dots */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full"
            style={{
              background: "hsl(179, 79%, 45%)",
              left: `${15 + i * 14}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.4,
            }}
          />
        ))}

        {/* Brand content */}
        <div className="relative z-10 text-center px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-16 h-16 rounded-2xl perceiva-gradient flex items-center justify-center mx-auto mb-6 shadow-lg shadow-accent/20">
              <span className="text-2xl font-bold text-white">P</span>
            </div>
            <h1 className="text-3xl font-bold text-white tracking-tight mb-3">Perceiva</h1>
            <p className="text-base text-white/60 font-medium">
              Perceive Patterns. Act with Precision.
            </p>
            <div className="mt-8 flex items-center justify-center gap-2">
              <div className="w-8 h-[1px] bg-white/20" />
              <span className="text-xs text-white/30 uppercase tracking-widest">Retail Intelligence</span>
              <div className="w-8 h-[1px] bg-white/20" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right Login Form — 60% */}
      <div className="flex-1 flex items-center justify-center bg-background p-6 md:p-12">
        <AnimatePresence mode="wait">
          {showDemo ? (
            <motion.div
              key="demo"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full max-w-2xl"
            >
              <DemoPersonaPicker onBack={() => setShowDemo(false)} />
            </motion.div>
          ) : (
            <motion.div
              key="login"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="w-full max-w-md"
            >
              {/* Mobile logo */}
              <div className="lg:hidden flex items-center gap-2 mb-8">
                <div className="w-10 h-10 rounded-xl perceiva-gradient flex items-center justify-center">
                  <span className="text-lg font-bold text-white">P</span>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-foreground">Perceiva</h2>
                  <p className="text-[10px] text-muted-foreground">Retail Intelligence</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-foreground tracking-tight">Welcome to Perceiva</h2>
              <p className="text-sm text-muted-foreground mt-1.5 mb-8">
                Sign in to access your retail intelligence dashboard
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="text-xs font-medium text-foreground mb-1.5 block">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-lg border border-border bg-card px-10 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium text-foreground mb-1.5 block">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full rounded-lg border border-border bg-card px-10 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-end">
                  <button type="button" className="text-xs text-accent hover:underline font-medium">
                    Forgot password?
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-accent text-accent-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
                >
                  Sign In
                </button>
              </form>

              <div className="mt-6 flex items-center gap-3">
                <div className="flex-1 h-[1px] bg-border" />
                <span className="text-xs text-muted-foreground">or</span>
                <div className="flex-1 h-[1px] bg-border" />
              </div>

              <button
                onClick={() => setShowDemo(true)}
                className="mt-4 w-full py-2.5 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-muted transition-colors flex items-center justify-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse-glow" />
                Demo Mode — Explore as any role
              </button>

              <p className="mt-8 text-center text-xs text-muted-foreground">
                Powered by your ERP data — updated hourly
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Login;