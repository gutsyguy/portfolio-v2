import { Section, SectionHeader, TagList } from "@/components/ui";

const skills = [
  {
    name: "Languages",
    tags: ["Python", "Go", "TypeScript", "JavaScript", "Java", "C", "C++"],
  },
  {
    name: "Backend & APIs",
    tags: ["REST", "WebSockets", "OAuth 2.0", "Microservices", "PostgreSQL", "Redis"],
  },
  {
    name: "DevOps & Infra",
    tags: [
      "AWS",
      "Docker",
      "GitHub Actions",
      "GitLab CI",
      "Terraform",
      "Ansible",
      "Kubernetes",
    ],
  },
  { name: "Systems", tags: ["Unix", "Linux", "TCP/IP", "HTTP", "Multithreading"] },
];

const Skills = () => (
  <Section className="glow-right min-h-full bg-panel [--glow-y:29rem] hud:pt-[3.5rem]">
    <SectionHeader label="TOOLKIT" title="Technical skills" />
    <dl className="mt-16">
      {skills.map(({ name, tags }) => (
        <div
          key={name}
          className="grid gap-4 border-t border-line py-[1.8125rem] hud:grid-cols-[29.25rem_1fr] hud:items-center hud:gap-0"
        >
          <dt className="display text-2xl hud:text-3xl hud:leading-tight">{name}</dt>
          <dd>
            <TagList tags={tags} />
          </dd>
        </div>
      ))}
    </dl>
  </Section>
);

export default Skills;
