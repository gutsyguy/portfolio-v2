export interface Metric {
  value: string;
  label: string;
}

export interface Quote {
  line1: string;
  line2: string;
  source: string;
}

export interface Highlight {
  title: string;
  body: string;
}

// Text fields are empty when the Firestore document does not have them.
export interface Experience {
  id: number;
  company: string;
  role: string;
  date: string;
  bullets: string[]; // plain text, never HTML
  tags: string[];
  metrics: Metric[];
  quote: Quote | null;
}

export interface Project {
  id: number;
  name: string;
  category: string;
  description: string;
  image: string;
  imageDark: string;
  github: string;
  technologies: string[];
  date: string;
  page: string; // sanitized HTML
  highlights: Highlight[];
}
