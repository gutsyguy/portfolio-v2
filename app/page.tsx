"use client";
import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";

/* eslint-disable @next/next/no-img-element -- the optimizer would drop the animation */

// The artwork is 1440x900 design pixels, and the portrait is placed on its black hole.
const Galaxy = () => {
  const { isDarkMode } = useTheme();
  const name = isDarkMode ? "home-dark" : "home-light";
  const still = `/art/${name}-still.webp`;

  return (
    <div className="absolute left-1/2 top-[calc(58%-31.25rem)] h-[56.25rem] w-[90rem] -translate-x-[58%] hud:left-0 hud:top-[-4.125rem] hud:translate-x-0">
      <picture>
        <source media="(prefers-reduced-motion: reduce)" srcSet={still} />
        <img
          src={`/art/${name}.webp`}
          alt=""
          className="h-full w-full bg-cover"
          style={{ backgroundImage: `url(${still})` }}
        />
      </picture>
      <img
        src="/art/cutout.webp"
        alt="Portrait of Yalamber Subba"
        className="absolute left-[47.1875rem] top-[23.25rem] w-[11.25rem]"
      />
    </div>
  );
};

const Home = () => (
  <section className="relative h-full min-h-[34rem] overflow-hidden font-mono tracking-[0.23em] hud:min-h-0">
    <Galaxy />
    <h1 className="display relative pt-8 text-center text-[12.25vw] !leading-[0.92] hud:pt-[1.4rem] hud:text-[10.3rem]">
      Yalamber
      <br />
      Subba
    </h1>

    <p className="absolute bottom-40 left-6 text-xs leading-loose hud:bottom-auto hud:left-16 hud:top-[22.25rem] hud:text-base hud:leading-[1.75rem]">
      SOFTWARE_ENGINEER
      <br />
      NOW_AT_RIVIAN
    </p>
    <p className="absolute bottom-40 right-6 text-xs leading-loose hud:bottom-auto hud:right-16 hud:top-[22.25rem] hud:text-base hud:leading-[1.75rem]">
      UC_DAVIS_CE_2028
    </p>

    <p className="absolute inset-x-0 bottom-24 text-center text-xs text-muted hud:bottom-[4.1rem] hud:text-base">
      ( CODE · CLOUD · SYSTEMS )
    </p>
    <span
      className="absolute bottom-4 left-1/2 hidden h-9 w-px bg-accent hud:block"
      aria-hidden="true"
    />

    <p className="absolute bottom-3.5 left-6 hidden text-[0.8125rem] leading-[1.5625rem] tracking-[0.25em] text-muted sm:block">
      38.5449_N / 121.7405_W
      <br />
      DAVIS_CALIFORNIA
    </p>
    <p className="absolute inset-x-0 bottom-3.5 text-center text-[0.8125rem] leading-[1.5625rem] tracking-[0.25em] text-muted sm:left-auto sm:right-5 sm:text-right">
      <Link href="/about" className="text-accent hover:underline">
        TAP_TO_EXPLORE
      </Link>
      <br />
      PORTFOLIO / 2026
    </p>
  </section>
);

export default Home;
