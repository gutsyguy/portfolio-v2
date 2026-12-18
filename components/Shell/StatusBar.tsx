"use client";
import { useEffect, useState } from "react";
import { AboutIcon, BellIcon, CarIcon, LockIcon } from "@/components/icons";
import { useTheme } from "@/context/ThemeContext";

// Empty until mounted, because the server does not know the visitor's time.
const Clock = () => {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
      );
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return <span className="min-w-[4.25rem] whitespace-nowrap text-right">{time}</span>;
};

const ThemeSwitch = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <div className="flex items-center gap-2.5">
      <span aria-hidden="true">{isDarkMode ? "Dark" : "Light"}</span>
      <button
        type="button"
        role="switch"
        aria-label="Light theme"
        aria-checked={!isDarkMode}
        onClick={toggleTheme}
        className="relative h-8 w-[3.75rem] rounded-full border border-ink bg-accent dark:bg-[#26211d]"
      >
        <span
          className={`absolute left-0.5 top-1/2 flex h-[1.625rem] w-[1.625rem] -translate-y-1/2 items-center justify-center rounded-full bg-[#f5f2ec] text-accent transition-transform dark:text-[#14100d] ${
            isDarkMode ? "" : "translate-x-7"
          }`}
        >
          <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
            {isDarkMode ? (
              <path fill="currentColor" d="M6 2a6 6 0 1 0 8 8A6 6 0 0 1 6 2Z" />
            ) : (
              <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <circle cx="8" cy="8" r="2.5" fill="currentColor" />
                <path d="M8 1.5v1M8 13.5v1M1.5 8h1M13.5 8h1M3.4 3.4l.7.7M11.9 11.9l.7.7M3.4 12.6l.7-.7M11.9 4.1l.7-.7" />
              </g>
            )}
          </svg>
        </span>
      </button>
    </div>
  );
};

const StatusBar = () => (
  <header className="flex h-[3.25rem] shrink-0 items-center justify-between bg-surface px-4 text-[0.9375rem] sm:px-7">
    <div className="flex items-center gap-8">
      <span className="hidden gap-8 sm:flex">
        <LockIcon />
        <CarIcon />
      </span>
      <span className="flex items-center gap-2">
        <AboutIcon className="h-5 w-5" />
        Yalamber
      </span>
      <span className="hidden sm:block">
        <BellIcon />
      </span>
    </div>
    <div className="flex items-center gap-4 sm:gap-[1.875rem]">
      <ThemeSwitch />
      <span className="hidden sm:ml-14 sm:block">60°</span>
      <span className="hidden items-center gap-2 text-sm sm:flex">
        LTE
        <svg viewBox="0 0 18 14" className="h-3.5 w-[1.125rem]" fill="currentColor" aria-hidden="true">
          <path d="M0 10h3v4H0zM5 7h3v7H5zM10 4h3v10h-3z" />
          <path d="M15 0h3v14h-3z" opacity="0.35" />
        </svg>
      </span>
      <Clock />
    </div>
  </header>
);

export default StatusBar;
