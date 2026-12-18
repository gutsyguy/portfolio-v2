"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { StarIcon } from "@/components/icons";

const COLORS = ["#ffffff", "#fff3dc", "#ffb27a", "#aecbff", "#cdb4ff", "#a8ffe4"];

// Fixed pseudo-random positions, so the server and the browser draw the same stars.
const stars = (() => {
  let seed = 7;
  const next = (max: number) => {
    seed = (seed * 16807) % 2147483647;
    return seed % max;
  };
  return Array.from({ length: 110 }, () => ({
    left: 2 + next(96),
    top: 6 + next(86),
    size: 8 + next(13),
    color: COLORS[next(COLORS.length)],
    delay: next(18) * 100,
  })).filter(({ left, top }) => left < 28 || left > 72 || top < 36 || top > 64);
})();

// Plays once per full load of the home page. It is CSS only and never takes clicks,
// so it cannot trap a visitor if scripts fail.
const Splash = () => {
  const pathname = usePathname();
  const [show] = useState(pathname === "/");
  if (!show) return null;

  return (
    <div className="splash" aria-hidden="true" data-testid="splash">
      {stars.map(({ left, top, size, color, delay }, index) => (
        <span
          key={index}
          className="splash-star"
          style={{
            left: `${left}%`,
            top: `${top}%`,
            width: `${size / 16}rem`,
            color,
            animationDelay: `${delay}ms`,
          }}
        >
          <StarIcon className="w-full" />
        </span>
      ))}
      <p className="display text-[clamp(1.5rem,7vw,2.75rem)] hud:text-[2.75rem]">
        Yalamber Subba
      </p>
      <div className="mt-6 h-1.5 w-64 overflow-hidden rounded-full bg-white/10 sm:w-[23.5rem]">
        <div className="splash-bar h-full rounded-full bg-accent" />
      </div>
    </div>
  );
};

export default Splash;
