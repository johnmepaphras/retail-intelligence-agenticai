import { useState } from "react";
import { motion } from "framer-motion";
import TopNav from "./TopNav";
import AppSidebar from "./AppSidebar";
import MobileTabBar from "./MobileTabBar";

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <TopNav onToggleSidebar={() => setSidebarCollapsed((p) => !p)} />
      <AppSidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed((p) => !p)} />
      <MobileTabBar />

      {/* Desktop: sidebar offset; Mobile: no offset */}
      <div className="pt-16 pb-16 lg:pb-0 min-h-screen">
        <motion.div
          className="hidden lg:block"
          style={{ position: "absolute" }}
        />
        <div
          className="transition-all duration-200 ease-in-out"
          style={{}}
        >
          {/* Use CSS for responsive sidebar margin */}
          <div className="lg:transition-[margin-left] lg:duration-200 lg:ease-in-out p-4 md:p-6"
            style={{
              marginLeft: "0px",
            }}
          >
            <style>{`
              @media (min-width: 1024px) {
                .main-content-area {
                  margin-left: ${sidebarCollapsed ? "64px" : "240px"} !important;
                  transition: margin-left 0.2s ease-in-out;
                }
              }
            `}</style>
            <div className="main-content-area">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainLayout;