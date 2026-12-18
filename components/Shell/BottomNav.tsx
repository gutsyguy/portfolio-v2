"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AboutIcon,
  ContactIcon,
  ExperienceIcon,
  HomeIcon,
  ProjectsIcon,
  SkillsIcon,
} from "@/components/icons";

const links = [
  { href: "/", label: "Home", Icon: HomeIcon },
  { href: "/about", label: "About", Icon: AboutIcon },
  { href: "/experience", label: "Experience", Icon: ExperienceIcon },
  { href: "/projects", label: "Projects", Icon: ProjectsIcon },
  { href: "/skills", label: "Skills", Icon: SkillsIcon },
  { href: "/contact", label: "Contact", Icon: ContactIcon },
];

const BottomNav = () => {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="shrink-0 border-t border-edge bg-surface">
      <ul className="mx-auto flex h-20 max-w-[46rem] hud:h-[6.5rem] hud:gap-2">
        {links.map(({ href, label, Icon }) => {
          const active =
            href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <li key={href} className="min-w-0 flex-1">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`relative flex h-full flex-col items-center justify-center gap-1.5 text-[0.6875rem] transition-colors hover:text-ink sm:text-[0.9375rem] hud:gap-2 ${
                  active ? "text-ink" : "text-muted"
                }`}
              >
                {active && (
                  <>
                    <span className="absolute top-0.5 h-1 w-3/4 rounded-full bg-ink hud:w-24" />
                    <span className="absolute bottom-1.5 h-[0.3rem] w-11 rounded-full bg-indicator hud:bottom-[1.125rem]" />
                  </>
                )}
                <span className={active ? "" : "text-ink/85"}>
                  <Icon />
                </span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default BottomNav;
