import type { BrowserContext, Route } from "@playwright/test";

// Stands in for Firestore's REST API, which the Lite SDK calls with POST :runQuery.
type Value = string | number | Value[] | { [key: string]: Value };
type Document = { [field: string]: Value };

const encode = (value: Value): object => {
  if (typeof value === "string") return { stringValue: value };
  if (typeof value === "number") return { integerValue: String(value) };
  if (Array.isArray(value)) return { arrayValue: { values: value.map(encode) } };
  return { mapValue: { fields: encodeFields(value) } };
};

const encodeFields = (fields: Document) =>
  Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, encode(value)]));

const TIME = "2026-01-01T00:00:00Z";
const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-headers": "*",
  "access-control-allow-methods": "*",
};

export const FIRESTORE = "https://firestore.googleapis.com/**";

// Answers a query with the matching documents, applying its slug filter if it has one.
export const answer = async (route: Route) => {
  if (route.request().method() === "OPTIONS") {
    return route.fulfill({ status: 204, headers: CORS });
  }
  const { structuredQuery } = route.request().postDataJSON();
  const name: string = structuredQuery.from[0].collectionId;
  const slug = structuredQuery.where?.fieldFilter?.value?.stringValue;
  const documents = (content[name] ?? []).filter(({ url }) => !slug || url === slug);

  return route.fulfill({
    headers: CORS,
    json: documents.length
      ? documents.map((fields, index) => ({
          document: {
            name: `projects/aggie-works/databases/(default)/documents/${name}/${index}`,
            fields: encodeFields(fields),
            createTime: TIME,
            updateTime: TIME,
          },
          readTime: TIME,
        }))
      : [{ readTime: TIME }],
  });
};

export const mockFirestore = (context: BrowserContext) => context.route(FIRESTORE, answer);

// Each collection has an entry with every field and one shaped like the oldest live data.
const content: Record<string, Document[]> = {
  timeline: [
    {
      id: 3,
      company: "Bubbel",
      role: "SWE intern",
      date: "Jun 2023 - Sep 2023",
      image: "/bubbel.jpeg",
      // Not migrated yet: HTML, with an attack that must come out as nothing.
      description:
        "<li>Engineered club &amp; chat feature<img src=x onerror=\"document.title='unsafe'\"></li> <li>   Built\n   messaging </li>",
    },
    {
      id: 14,
      company: "Rivian & Volkswagen Group Technologies",
      role: "Software Engineer Intern",
      date: "SEP_2026 — PRESENT",
      tags: ["Python", "Ansible", "Terraform", "Kubernetes", "GitLab CI", "AWS"],
      metrics: [
        { value: "4s → 200ms", label: "API_LATENCY" },
        { value: "300+", label: "DEVICES_MONITORED" },
        { value: "20k+", label: "DEPLOYS_CLASSIFIED" },
        { value: "5 min", label: "BUILD_TIME" },
        { value: "missing its label" },
      ],
      quote: {
        line1: "From 4 seconds",
        line2: "to 200 milliseconds.",
        source: "API_LATENCY, RIVIAN_&_VW_GROUP_TECHNOLOGIES",
      },
      bullets: [
        "Fixed 4s API latency caused by worker saturation from heavy polling.",
        "Markup such as <img src=x onerror=\"document.title='unsafe'\"> is only text.",
      ],
    },
  ],
  projects: [
    {
      id: "3",
      name: "netflex",
      date: "September 2024",
      description: "a netflix clone",
      github: "https://github.com/gutsyguy/netflex",
      image: "/netflex.png",
      url: "netflex",
      tools: ["Next.js, ", "React.js"],
      page: "<h1>Work in progress</h1><img src={`/netflex.png`}>",
    },
    {
      id: 5,
      name: "S3 Inspired File System",
      category: "C++ / SYSTEMS",
      description:
        "A distributed file server with HTTP/REST APIs, using Linux system calls for persistent file and directory storage. Handles concurrent GET, PUT, and DELETE operations.",
      github: "https://github.com/gutsyguy",
      image: "/art/s3-light.svg",
      imageDark: "/art/s3-dark.svg",
      tools: ["C++", "HTTP / REST", "Unix filesystems", "Disk I/O"],
      highlights: [
        {
          title: "Concurrent by design",
          body: "HTTP/REST APIs serving GET, PUT, and DELETE operations at the same time.",
        },
        {
          title: "Safe when writes fail",
          body: "Filesystem mutations are designed to prevent partial writes and preserve consistency during failed operations.",
        },
      ],
    },
  ],
};
