"use client";
import Image from "next/image";
import { useState } from "react";
import {
  LoadError,
  Loading,
  PillLink,
  Section,
  SectionHeader,
  TagList,
} from "@/components/ui";
import { getProjects } from "@/lib/content";
import { Project } from "@/lib/interfaces";
import { useContent } from "@/lib/useContent";

interface ProjectImageProps {
  src: string;
  name: string;
  framed?: boolean;
  className?: string;
}

const ProjectImage = ({ src, name, framed = false, className = "" }: ProjectImageProps) => {
  const [missing, setMissing] = useState(false);
  if (!src || missing) return null;

  return (
    <div
      className={`relative aspect-[560/488] w-full max-w-[35rem] overflow-hidden rounded-2xl ${
        framed ? "card" : ""
      } ${className}`}
    >
      <Image
        src={src}
        alt={`${name} preview`}
        fill
        sizes="(min-width: 1024px) 560px, 100vw"
        className={`object-contain ${framed ? "rounded-[2.75rem] p-8" : ""}`}
        onError={() => setMissing(true)}
      />
    </div>
  );
};

const ProjectRow = ({ project, flip }: { project: Project; flip: boolean }) => (
  <article>
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-8">
      <div className={flip ? "lg:order-last" : ""}>
        <p className="font-mono text-sm uppercase tracking-[0.2em] text-accent">
          {project.category || project.date}
        </p>
        <h2 className="mb-6 mt-5 text-3xl font-medium hud:text-[2.3rem]">{project.name}</h2>
        <p className="mb-5 max-w-[33.5rem] leading-[1.625rem]">
          {project.description}
        </p>
        <TagList tags={project.technologies} />
        {project.github && (
          <div className="mt-6">
            <PillLink href={project.github}>GitHub</PillLink>
          </div>
        )}
      </div>
      <div>
        <ProjectImage
          src={project.image}
          name={project.name}
          // Art made for each theme has its own panel. Plain screenshots get one here.
          framed={!project.imageDark}
          className={project.imageDark ? "dark:hidden" : ""}
        />
        <ProjectImage
          src={project.imageDark}
          name={project.name}
          className="hidden dark:block"
        />
      </div>
    </div>
    {project.highlights.length > 0 && (
      <section className="mt-16">
        <h3 className="mb-6 font-mono tracking-[0.2em] text-muted">UNDER_THE_HOOD</h3>
        <dl>
          {project.highlights.map(({ title, body }) => (
            <div
              key={title}
              className="grid items-center gap-2 border-t border-line py-7 lg:grid-cols-2 lg:gap-8"
            >
              <dt className="text-2xl font-medium">{title}</dt>
              <dd className="leading-[1.625rem]">{body}</dd>
            </div>
          ))}
        </dl>
      </section>
    )}
  </article>
);

const ProjectsPage = () => {
  const { state, retry } = useContent(getProjects);

  return (
    <Section>
      <SectionHeader label="SELECTED_WORK" title="Projects" />
      {state.status === "loading" && <Loading />}
      {state.status === "error" && <LoadError onRetry={retry} />}
      {state.status === "ready" && (
        <div className="mt-16 space-y-24">
          {state.data.map((project, index) => (
            <ProjectRow
              key={`${project.id}-${project.name}`}
              project={project}
              flip={index % 2 === 1}
            />
          ))}
        </div>
      )}
    </Section>
  );
};

export default ProjectsPage;
