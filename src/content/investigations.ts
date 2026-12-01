import type { CategorySlug } from "@/content/site";

export type InvestigationStatus =
  | "RESEARCH IN PROGRESS"
  | "SCOPING"
  | "PUBLISHED"
  | "AWAITING VERIFICATION";

export type EvidenceLabel =
  | "VERIFIED"
  | "ESTIMATE"
  | "FIRSTHAND ACCOUNT"
  | "UNVERIFIED SUBMISSION"
  | "QUESTION AWAITING ANSWERS";

export type Investigation = {
  id: string;
  slug: string;
  title: string;
  category: CategorySlug;
  status: InvestigationStatus;
  summary: string;
  intro: string;
  whyItMatters: string;
  keyQuestions: string[];
  scope: string[];
  dataRequests: string[];
  publishedAt?: string;
  updatedLabel: string;
  readingTime: string;
  kind: "investigation" | "report";
  items?: number;
};

export const INVESTIGATIONS: Investigation[] = [
  {
    id: "001",
    slug: "2023-placement-reality",
    title: "The 2023 Placement Reality Check",
    category: "placements",
    status: "RESEARCH IN PROGRESS",
    summary:
      "Colleges publish placement numbers every year. But what do those numbers actually tell us?",
    intro:
      "Placement posters reduce a graduating batch to a percentage and a headline package. This investigation asks what sits behind those figures: how many students were actually placed, what the median offer looked like, how outcomes differed by branch, and how many students were still looking for work when the numbers were released.",
    whyItMatters:
      "Placement data shapes admissions decisions, rankings, and the expectations students carry into their final year. When definitions are loose and context is missing, a number can be technically accurate and still misleading. We are collecting the underlying material before drawing any conclusions.",
    keyQuestions: [
      "How many students were in the 2023 batch, and how many received offers?",
      "Does the published percentage include on-campus offers, off-campus offers, internships converted to offers, or all of them?",
      "What was the median package, and what was the spread around it?",
      "How did outcomes differ across branches and degree programmes?",
      "How many students were still seeking employment at the time of publication?",
      "Which companies hired, and how many offers did each make?",
    ],
    scope: [
      "Placement percentage",
      "Median package",
      "Highest package",
      "Branch-wise outcomes",
      "Students still seeking employment",
      "Company-wise hiring",
    ],
    dataRequests: [
      "Official placement reports or brochures for the 2023 batch",
      "Batch-level statistics with definitions for 'placed' and 'package'",
      "Branch-wise or programme-wise breakdowns",
      "Firsthand accounts that describe what the published numbers leave out",
    ],
    updatedLabel: "No findings published",
    readingTime: "4 min",
    kind: "investigation",
  },
  {
    id: "002",
    slug: "admissions-promises",
    title: "What Are Students Actually Being Promised?",
    category: "admissions",
    status: "SCOPING",
    summary:
      "A review of claims made during admissions: placement support, infrastructure, faculty, and the small print students rarely see until later.",
    intro:
      "Admissions material is a promise made in advance. This investigation will compare what is promised at the point of application with what students say they received. It has not begun publishing findings; we are defining the evidence needed first.",
    whyItMatters:
      "Prospective students make expensive decisions using material designed to persuade them. Understanding which claims are measurable — and which are not — is the first step toward accountability.",
    keyQuestions: [
      "Which claims in admissions material are measurable, and which are not?",
      "Are placement and infrastructure claims updated between admission and arrival?",
      "What do students say was missing from the information they received?",
    ],
    scope: [
      "Admissions brochures",
      "Counselling transcripts",
      "Refund and withdrawal terms",
      "Student accounts",
    ],
    dataRequests: [
      "Admissions brochures and official claim pages",
      "Written communication sent to applicants",
      "Firsthand accounts of information given at counselling",
    ],
    updatedLabel: "Scoping",
    readingTime: "3 min",
    kind: "investigation",
  },
  {
    id: "003",
    slug: "campus-brochures-vs-reality",
    title: "Campus Brochures vs Campus Reality",
    category: "infrastructure",
    status: "SCOPING",
    summary:
      "Laboratories, hostels, libraries, and facilities: comparing what is pictured with what students say is available.",
    intro:
      "Campus infrastructure is easy to photograph and difficult to verify. This investigation will document the gap between published facility claims and day-to-day access, using dated official material and student accounts rather than impressions.",
    whyItMatters:
      "Facilities affect the quality of education and the cost of attending. Claims about them deserve the same scrutiny as claims about placements.",
    keyQuestions: [
      "Which facilities are promised, and which are consistently available?",
      "Are access hours, capacity, and condition documented anywhere?",
      "How do student accounts compare with official descriptions?",
    ],
    scope: [
      "Hostels",
      "Laboratories",
      "Library and digital resources",
      "Sports and common spaces",
    ],
    dataRequests: [
      "Official campus facility pages and brochures",
      "Dated photographs with a verifiable source",
      "Firsthand accounts describing access and condition",
    ],
    updatedLabel: "Scoping",
    readingTime: "3 min",
    kind: "investigation",
  },
  {
    id: "R01",
    slug: "reading-a-placement-report",
    title: "Field Guide: How to Read a Placement Report",
    category: "placements",
    status: "PUBLISHED",
    summary:
      "A practical checklist for reading placement numbers without treating a headline figure as a complete story.",
    intro:
      "Before publishing any placement investigation, we need a shared method. This field guide sets out the questions we ask of every report: who is counted, what counts as placed, which offers are included, and what the median can tell you that a highest package cannot.",
    whyItMatters:
      "A number without a definition is not evidence. This guide is published so readers can apply the same standard to any institution's report, including ours.",
    keyQuestions: [
      "Who is in the denominator?",
      "What exactly counts as a placement?",
      "Is the package CTC, fixed pay, stipend, or something else?",
      "Are offers from PPOs and off-campus processes included?",
      "What does the distribution look like beyond the median?",
    ],
    scope: [
      "Definitions",
      "Denominators",
      "Compensation terms",
      "Time horizons",
      "Distribution",
    ],
    dataRequests: [
      "Reports that state their definitions clearly",
      "Corrections to published figures",
    ],
    publishedAt: "2026-11-27",
    updatedLabel: "Published 27 Nov 2026",
    readingTime: "6 min",
    kind: "report",
  },
];

export function getInvestigation(slug: string): Investigation | undefined {
  return INVESTIGATIONS.find((investigation) => investigation.slug === slug);
}

export const FEATURED = INVESTIGATIONS[0];
