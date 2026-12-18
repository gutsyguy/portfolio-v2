"use client";
import { ReactNode, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import BottomNav from "./BottomNav";
import Splash from "./Splash";
import StatusBar from "./StatusBar";

// On large windows the screen sits inside the car dashboard. Elsewhere it fills the window.
const Shell = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  const content = useRef<HTMLElement>(null);

  useEffect(() => {
    content.current?.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="dashboard">
      <div className="dashboard-art" aria-hidden="true" />
      <div className="bezel">
        <div className="relative flex h-full flex-col overflow-hidden bg-surface">
          <StatusBar />
          <main
            ref={content}
            tabIndex={0}
            aria-label="Page content"
            className="relative min-h-0 flex-1 overflow-y-auto overflow-x-hidden focus-visible:outline-offset-[-2px]"
          >
            {children}
          </main>
          <BottomNav />
          <Splash />
        </div>
      </div>
    </div>
  );
};

export default Shell;
