import { readFileSync } from "node:fs";
import path from "node:path";

export type PolicyKey = "terms" | "privacy" | "refund";

export interface PolicySection {
  id: string;
  number: string;
  title: string;
  level: number;
  paragraphs: string[];
}

export interface PolicyDocument {
  title: string;
  summary: string;
  effectiveDate: string;
  sections: PolicySection[];
}

const policyConfig: Record<
  PolicyKey,
  { title: string; summary: string; fileName: string }
> = {
  terms: {
    title: "Terms of Use",
    summary: "The terms that govern access to our website, programs, and services.",
    fileName: "BUSINESS_ANALYSIS_SCHOOL_TERMS_OF_USE.md",
  },
  privacy: {
    title: "Privacy Policy",
    summary: "How we collect, use, protect, and manage your personal information.",
    fileName: "Business_Analysis_School_Privacy_Policy.md",
  },
  refund: {
    title: "Refund Policy",
    summary: "Clear guidance on refund eligibility, requests, and processing.",
    fileName: "BUSINESS_ANALYSIS_SCHOOL_TERMS_OF_USE.md",
  },
};

const headingPattern = /^(\d+(?:\.\d+)*)(?:\.)?\s+(.+)$/;

function toSectionId(number: string, title: string): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return `section-${number.replace(/\./g, "-")}-${slug}`;
}

function getDocumentLines(key: PolicyKey, source: string): string[] {
  const lines = source.replace(/^\uFEFF/, "").split(/\r?\n/);

  if (key === "refund") {
    const start = lines.findIndex((line) => /^15\.\s+Refund Policy$/.test(line.trim()));
    const end = lines.findIndex((line) => /^16\.\s+Amendments$/.test(line.trim()));

    if (start === -1 || end === -1 || end <= start) {
      throw new Error("Refund Policy section could not be found in the Terms of Use.");
    }

    return lines.slice(start, end);
  }

  if (key === "terms") {
    const start = lines.findIndex((line) => /^1\.\s+Acceptance of Terms$/.test(line.trim()));

    if (start === -1) {
      throw new Error("Terms of Use sections could not be found in the source document.");
    }

    return lines.slice(start);
  }

  return lines.filter(
    (line, index) =>
      index !== 0 &&
      !/^This Privacy Policy is effective as of\b/.test(line.trim()),
  );
}

function parseSections(key: PolicyKey, lines: string[]): {
  intro: string[];
  sections: PolicySection[];
} {
  const intro: string[] = [];
  const sections: PolicySection[] = [];
  let currentSection: PolicySection | undefined;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    const heading = line.match(headingPattern);
    if (heading) {
      const [, number, title] = heading;
      currentSection = {
        id: toSectionId(number, title),
        number,
        title,
        level: number.split(".").length,
        paragraphs: [],
      };
      sections.push(currentSection);
    } else if (currentSection) {
      currentSection.paragraphs.push(line);
    } else if (key === "privacy") {
      intro.push(line);
    }
  }

  if (sections.length === 0) {
    throw new Error(`No sections could be parsed for the ${key} policy.`);
  }

  return { intro, sections };
}

export function getPolicyDocument(key: PolicyKey): PolicyDocument {
  const config = policyConfig[key];
  const source = readFileSync(
    path.join(process.cwd(), config.fileName),
    "utf8",
  );
  const lines = getDocumentLines(key, source);
  const { intro, sections } = parseSections(key, lines);

  return {
    title: config.title,
    summary: config.summary,
    effectiveDate: "30 November 2026",
    sections:
      intro.length > 0
        ? [
            {
              id: "policy-overview",
              number: "",
              title: "Overview",
              level: 1,
              paragraphs: intro,
            },
            ...sections,
          ]
        : sections,
  };
}
