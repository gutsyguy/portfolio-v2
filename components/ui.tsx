import { ReactNode } from "react";
import { ArrowIcon } from "@/components/icons";

export const Section = ({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) => (
  <section className={`px-6 py-10 sm:px-12 hud:px-36 hud:py-[4.5rem] ${className}`}>
    {children}
  </section>
);

const Plus = () => (
  <span className="text-sm text-accent" aria-hidden="true">
    +
  </span>
);

export const SectionHeader = ({ label, title }: { label: string; title: string }) => (
  <header>
    <p className="flex items-center gap-4 font-mono text-base tracking-[0.23em] text-muted">
      <Plus />
      {label}
      <span className="h-px flex-1 bg-rule" />
      <Plus />
    </p>
    <h1 className="display mt-5 text-[clamp(1.625rem,7.2vw,3rem)] hud:text-5xl hud:leading-[1.1]">
      {title}
    </h1>
  </header>
);

export const Tag = ({ children }: { children: ReactNode }) => (
  <li className="flex h-[2.0625rem] items-center rounded-full border border-line px-[0.8125rem] font-mono text-[0.8125rem] uppercase tracking-[0.16em] text-muted">
    {children}
  </li>
);

export const TagList = ({ tags }: { tags: string[] }) =>
  tags.length > 0 && (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <Tag key={tag}>{tag}</Tag>
      ))}
    </ul>
  );

export const pillClass =
  "inline-flex h-[3.25rem] items-center gap-2 rounded-full border border-line px-[1.4rem] transition-colors hover:border-accent hover:text-accent";

export const PillLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={pillClass}>
    {children}
    <ArrowIcon />
  </a>
);

export const Loading = () => (
  <p role="status" className="mt-16 font-mono tracking-[0.2em] text-muted">
    LOADING...
  </p>
);

export const LoadError = ({ onRetry }: { onRetry: () => void }) => (
  <div role="alert" className="mt-16 flex flex-col items-start gap-6">
    <p className="text-lg">This content could not be loaded. Please try again.</p>
    <button type="button" onClick={onRetry} className={pillClass}>
      Retry
    </button>
  </div>
);
