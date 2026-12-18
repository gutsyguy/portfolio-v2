import { ReactNode } from "react";

interface IconProps {
  children: ReactNode;
  className?: string;
}

const Icon = ({ children, className = "h-6 w-6" }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

// Navigation paths are the Figma exports, shifted from their 116x104 tile to a 24x24 box.
const NavIcon = ({ children, className }: IconProps) => (
  <Icon className={className}>
    <g transform="translate(-46 -24)">{children}</g>
  </Icon>
);

export const HomeIcon = () => (
  <NavIcon>
    <path d="M48 34L58 26L68 34V46H61V39H55V46H48V34Z" />
  </NavIcon>
);

export const AboutIcon = ({ className }: { className?: string }) => (
  <NavIcon className={className}>
    <path d="M63 31C63 33.7614 60.7614 36 58 36C55.2386 36 53 33.7614 53 31C53 28.2386 55.2386 26 58 26C60.7614 26 63 28.2386 63 31Z" />
    <path d="M48 47C48 41 52.5 38 58 38C63.5 38 68 41 68 47H48Z" />
  </NavIcon>
);

export const ExperienceIcon = () => (
  <NavIcon>
    <path d="M69 36C69 42.0751 64.0751 47 58 47C51.9249 47 47 42.0751 47 36C47 29.9249 51.9249 25 58 25C64.0751 25 69 29.9249 69 36Z" />
    <path d="M63.5 30.5L52 35.5L57 37L58.5 42L63.5 30.5Z" />
  </NavIcon>
);

export const ProjectsIcon = () => (
  <NavIcon>
    <path d="M50 26H66C67.1046 26 68 26.8954 68 28V32C68 33.1046 67.1046 34 66 34H50C48.8954 34 48 33.1046 48 32V28C48 26.8954 48.8954 26 50 26Z" />
    <path d="M50 38H66C67.1046 38 68 38.8954 68 40V44C68 45.1046 67.1046 46 66 46H50C48.8954 46 48 45.1046 48 44V40C48 38.8954 48.8954 38 50 38Z" />
    <path d="M52.5 30H52.51M52.5 42H52.51M57 30H64M57 42H64" />
  </NavIcon>
);

export const SkillsIcon = () => (
  <NavIcon>
    <path d="M49 26H53H63H67M49 46H53H63H67M51 24V28M51 44V48M65 24V28M65 44V48M58 26V46" />
    <path d="M56 32H60C60.5523 32 61 32.4477 61 33V39C61 39.5523 60.5523 40 60 40H56C55.4477 40 55 39.5523 55 39V33C55 32.4477 55.4477 32 56 32Z" />
  </NavIcon>
);

export const ContactIcon = () => (
  <NavIcon>
    <path d="M47 27H69V42H57L51 47V42H47V27Z" />
  </NavIcon>
);

export const LockIcon = () => (
  <Icon className="h-5 w-5">
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </Icon>
);

export const CarIcon = () => (
  <Icon className="h-5 w-5">
    <path d="M3 12L5.5 5.5H18.5L21 12V18H3V12ZM3 11.5H21M5.5 18V20.5M18.5 18V20.5M7 15H8M16 15H17" />
  </Icon>
);

export const BellIcon = () => (
  <Icon className="h-5 w-5">
    <path d="M5 17L6.5 14V10a5.5 5.5 0 0 1 11 0V14L19 17ZM10.5 20.5H13.5" />
  </Icon>
);

export const ArrowIcon = () => (
  <svg
    viewBox="0 0 12 12"
    className="h-3 w-3"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M1.5 10.5L10.5 1.5M4 1.5H10.5V8" />
  </svg>
);

export const StarIcon = ({ className = "h-3.5 w-3.5" }: { className?: string }) => (
  <svg viewBox="0 0 14 14" className={className} fill="currentColor" aria-hidden="true">
    <path d="M7 0L8.4 5.6L14 7L8.4 8.4L7 14L5.6 8.4L0 7L5.6 5.6Z" />
  </svg>
);
