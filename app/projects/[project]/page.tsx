"use client";
import { useCallback } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { LoadError, Loading, pillClass, Section, SectionHeader } from "@/components/ui";
import { getProject } from "@/lib/content";
import { useContent } from "@/lib/useContent";

const ProjectPage = () => {
  const { project: slug } = useParams<{ project: string }>();
  const load = useCallback(() => getProject(slug), [slug]);
  const { state, retry } = useContent(load);

  if (state.status !== "ready") {
    return (
      <Section>
        {state.status === "loading" ? <Loading /> : <LoadError onRetry={retry} />}
      </Section>
    );
  }

  const project = state.data;
  if (!project) {
    return (
      <Section>
        <SectionHeader label="NO_SIGNAL" title="Project not found" />
        <Link href="/projects" className={`${pillClass} mt-10`}>
          All projects
        </Link>
      </Section>
    );
  }

  return (
    <Section>
      <SectionHeader label="PROJECT" title={project.name} />
      <p className="mt-4 font-mono text-sm uppercase tracking-[0.2em] text-accent">
        Yalamber Subba {project.date}
      </p>
      <div
        className="stored-html mt-10"
        dangerouslySetInnerHTML={{ __html: project.page }}
      />
    </Section>
  );
};

export default ProjectPage;
