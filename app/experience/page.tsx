"use client";
import { LoadError, Loading, Section, SectionHeader, TagList } from "@/components/ui";
import { getExperience } from "@/lib/content";
import { Experience } from "@/lib/interfaces";
import { useContent } from "@/lib/useContent";

const ExperienceCard = ({ job }: { job: Experience }) => (
  <li className="relative pb-14 pl-8 last:pb-0 hud:pl-14">
    <span
      className="absolute left-[-0.375rem] top-[3.1rem] h-3 w-3 rounded-full bg-accent shadow-[0_0_0.75rem_rgb(var(--accent))]"
      aria-hidden="true"
    />
    <article className="card p-6 hud:p-10">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h2 className="text-2xl font-medium">{job.company}</h2>
        <p className="font-mono text-sm uppercase tracking-[0.2em] text-accent">
          {job.date}
        </p>
      </div>
      <p className="mb-6 mt-2 font-medium">{job.role}</p>
      <TagList tags={job.tags} />
      {job.metrics.length > 0 && (
        <dl className="mt-7 grid grid-cols-2 gap-6 border-y border-line py-7 lg:grid-cols-4">
          {job.metrics.map(({ value, label }) => (
            <div key={label} className="flex min-w-0 flex-col-reverse">
              <dt className="mt-2 break-words font-mono text-sm tracking-[0.12em] text-muted">
                {label}
              </dt>
              <dd className="display text-xl hud:text-3xl hud:leading-tight">{value}</dd>
            </div>
          ))}
        </dl>
      )}
      {job.bullets.length > 0 && (
        <ul className="bullets mt-7 space-y-3.5 leading-[1.625rem]">
          {job.bullets.map((bullet, index) => (
            <li key={index}>{bullet}</li>
          ))}
        </ul>
      )}
    </article>
  </li>
);

const ExperiencePage = () => {
  const { state, retry } = useContent(getExperience);
  const jobs = state.status === "ready" ? state.data : [];

  return (
    <>
      <Section className="glow-right min-h-full bg-panel">
        <SectionHeader label="TRAJECTORY" title="Professional experience" />
        {state.status === "loading" && <Loading />}
        {state.status === "error" && <LoadError onRetry={retry} />}
        {state.status === "ready" && (
          <ol className="ml-2 mt-16 border-l border-accent/40">
            {jobs.map((job) => (
              <ExperienceCard key={`${job.id}-${job.company}`} job={job} />
            ))}
          </ol>
        )}
      </Section>
      {jobs.map(
        ({ id, quote }) =>
          quote && (
            <figure
              key={id}
              className="glow-center px-6 py-28 text-center hud:py-40"
            >
              <blockquote className="display text-[clamp(1.5rem,6.5vw,4.6rem)] !leading-none hud:text-[4.6rem]">
                {quote.line1}
                <br />
                <span className="text-accent">{quote.line2}</span>
              </blockquote>
              <figcaption className="mt-12 break-words font-mono text-sm tracking-[0.2em] text-muted hud:text-base">
                — {quote.source}
              </figcaption>
            </figure>
          )
      )}
    </>
  );
};

export default ExperiencePage;
