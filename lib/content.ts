// DOMPurify returns its input unchanged without a DOM, so this must never run on the server.
import "client-only";
import DOMPurify from "dompurify";
import { collection, getDocs, query, where } from "firebase/firestore/lite";
import { db } from "@/lib/firebase";
import { Experience, Highlight, Metric, Project, Quote } from "@/lib/interfaces";

type Fields = Record<string, unknown>;

// Firestore Lite has no timeout of its own.
const TIMEOUT_MS = 10_000;

const withTimeout = <T>(request: Promise<T>): Promise<T> => {
  let timer: ReturnType<typeof setTimeout>;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error("Firestore timed out")), TIMEOUT_MS);
  });
  return Promise.race([request, timeout]).finally(() => clearTimeout(timer));
};

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

const list = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);

// Some stored values end in a comma, such as "React Native, ".
const tags = (value: unknown) =>
  list(value)
    .map((item) => text(item).replace(/,$/, "").trim())
    .filter(Boolean);

// Reads the named text fields, or returns null if any is missing.
const textFields = <K extends string>(value: unknown, ...keys: K[]) => {
  const fields = (value ?? {}) as Fields;
  const result = Object.fromEntries(keys.map((key) => [key, text(fields[key])]));
  return keys.every((key) => result[key]) ? (result as Record<K, string>) : null;
};

// next/image throws on hosts that are not configured, so only local files are allowed.
const localImage = (value: unknown) =>
  /^\/(?!\/)/.test(text(value)) ? text(value) : "";

const webLink = (value: unknown) =>
  /^https?:\/\//.test(text(value)) ? text(value) : "";

// Entries not yet migrated hold a run of <li> items as HTML. Only their text is used, and
// DOMParser neither runs scripts nor loads images.
const legacyBullets = (html: string) => {
  const { body } = new DOMParser().parseFromString(html, "text/html");
  const items = body.querySelectorAll("li");
  return Array.from(items.length ? items : [body], (item) =>
    (item.textContent ?? "").replace(/\s+/g, " ").trim()
  );
};

const toBullets = (fields: Fields) => {
  const stored = list(fields.bullets).map(text);
  const bullets = stored.length ? stored : legacyBullets(text(fields.description));
  return bullets.filter(Boolean);
};

const toExperience = (fields: Fields): Experience => ({
  id: Number(fields.id) || 0,
  company: text(fields.company),
  role: text(fields.role),
  date: text(fields.date),
  bullets: toBullets(fields),
  tags: tags(fields.tags),
  metrics: list(fields.metrics)
    .map((item): Metric | null => textFields(item, "value", "label"))
    .filter((item) => item !== null),
  quote: textFields(fields.quote, "line1", "line2", "source") as Quote | null,
});

const toProject = (fields: Fields): Project => ({
  id: Number(fields.id) || 0,
  name: text(fields.name),
  category: text(fields.category),
  description: text(fields.description),
  image: localImage(fields.image),
  imageDark: localImage(fields.imageDark),
  github: webLink(fields.github),
  technologies: tags(fields.tools),
  date: text(fields.date),
  // Turn src={`...`} and src={"..."} from the stored JSX into src="...". Sanitizing has
  // to come last: it rewrites those values, and it must check the final HTML.
  page: DOMPurify.sanitize(
    text(fields.page).replace(/src={[`"]([^`"]*)[`"]}/g, (_, url) => `src="${url}"`)
  ),
  highlights: list(fields.highlights)
    .map((item): Highlight | null => textFields(item, "title", "body"))
    .filter((item) => item !== null),
});

const newestFirst = (a: { id: number }, b: { id: number }) => b.id - a.id;

export const getExperience = async () => {
  const snapshot = await withTimeout(getDocs(collection(db, "timeline")));
  return snapshot.docs.map((doc) => toExperience(doc.data())).sort(newestFirst);
};

export const getProjects = async () => {
  const snapshot = await withTimeout(getDocs(collection(db, "projects")));
  return snapshot.docs.map((doc) => toProject(doc.data())).sort(newestFirst);
};

// Resolves to null when no project has this slug.
export const getProject = async (slug: string) => {
  const snapshot = await withTimeout(
    getDocs(query(collection(db, "projects"), where("url", "==", slug)))
  );
  return snapshot.empty ? null : toProject(snapshot.docs[0].data());
};
