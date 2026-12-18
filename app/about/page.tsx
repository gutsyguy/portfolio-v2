import Image from "next/image";
import { Section, SectionHeader, TagList } from "@/components/ui";

const coursework = [
  "Data Structures & Algorithms",
  "Computer Architecture",
  "Operating Systems",
];

const About = () => (
  <Section className="glow-left flex min-h-full flex-col gap-10 hud:flex-row hud:items-center hud:gap-24 hud:py-10">
    <Image
      src="/yalamber.png"
      alt="Yalamber Subba"
      width={320}
      height={427}
      priority
      className="h-[26.6875rem] w-80 max-w-full shrink-0 rounded-2xl object-cover"
    />
    <div className="min-w-0 flex-1">
      <SectionHeader label="PROFILE" title="About me" />
      <div className="mt-9 space-y-4 text-lg leading-[1.875rem]">
        <p>
          Hey, I&apos;m Yalamber. I&apos;m a computer engineering student at UC Davis
          who builds the infrastructure other engineers depend on: APIs, pipelines,
          deploy systems, and monitoring.
        </p>
        <p>
          I&apos;m currently a software engineer intern at Rivian &amp; Volkswagen
          Group Technologies. Before that, I was at Amazon Web Services, automating
          security review for launches across 200+ services.
        </p>
        <p>
          On my own projects I go lower in the stack, like a distributed file server
          in C++ built on Linux system calls.
        </p>
      </div>
      <div className="mt-8 border-t border-line pt-6">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-medium">B.S. Computer Engineering, UC Davis</p>
          <p className="font-mono text-sm tracking-[0.2em] text-accent">
            EXPECTED_JUN_2028
          </p>
        </div>
        <TagList tags={coursework} />
      </div>
    </div>
  </Section>
);

export default About;
